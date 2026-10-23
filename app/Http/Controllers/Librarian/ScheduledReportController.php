<?php

namespace App\Http\Controllers\Librarian;

use App\Http\Controllers\Controller;
use App\Models\ScheduledReport;
use App\Models\GeneratedReport;
use App\Models\User;
use App\Mail\ScheduledReportMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Carbon\Carbon;
use Barryvdh\DomPDF\Facade\Pdf;

class ScheduledReportController extends Controller
{
    /**
     * Resolve the governing Super Admin for a librarian or library.
     */
    public static function getSuperAdminFor($user, $library): ?User
    {
        // 1. Check if librarian user was created by a super admin
        if ($user && $user->created_by) {
            $creator = User::find($user->created_by);
            if ($creator && in_array($creator->role, ['super_admin', 'owner', 'admin'])) {
                return $creator;
            }
        }

        // 2. Check if library was created by a super admin
        if ($library && $library->created_by) {
            $libCreator = User::find($library->created_by);
            if ($libCreator && in_array($libCreator->role, ['super_admin', 'owner', 'admin'])) {
                return $libCreator;
            }
        }

        // 3. Fallback: Any active Super Admin, then Owner
        return User::where('role', 'super_admin')->first()
            ?? User::where('role', 'owner')->first();
    }

    public function index()
    {
        $user = Auth::user();
        $library = $user->library;

        if (!$library) {
            return response()->json(['error' => 'No library assigned.'], 403);
        }

        $superAdmin = self::getSuperAdminFor($user, $library);

        $scheduled = ScheduledReport::where('library_id', $library->id)
            ->with('user:id,name,email')
            ->latest()
            ->get();

        $history = GeneratedReport::where('library_id', $library->id)
            ->with(['user:id,name,email', 'scheduledReport'])
            ->latest()
            ->get();

        return response()->json([
            'super_admin' => $superAdmin ? [
                'id' => $superAdmin->id,
                'name' => $superAdmin->name,
                'email' => $superAdmin->email,
            ] : null,
            'scheduled' => $scheduled->map(function ($s) {
                return [
                    'id' => $s->id,
                    'type' => $s->report_type,
                    'frequency' => $s->frequency,
                    'format' => $s->format,
                    'recipient' => $s->recipient_email,
                    'time' => $s->send_time,
                    'status' => $s->status,
                    'last_generated_at' => $s->last_generated_at ? $s->last_generated_at->toDateTimeString() : null,
                    'next_run_at' => $s->next_run_at ? $s->next_run_at->toDateTimeString() : null,
                    'created_at' => $s->created_at ? $s->created_at->toDateTimeString() : null,
                ];
            }),
            'history' => $history->map(function ($h) {
                return [
                    'id' => $h->id,
                    'name' => $h->report_title,
                    'type' => $h->report_type,
                    'frequency' => $h->frequency,
                    'format' => $h->format,
                    'file_path' => $h->file_path,
                    'generatedAt' => $h->created_at ? $h->created_at->format('Y-m-d H:i') : '',
                ];
            }),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'report_type' => 'required|string',
            'frequency' => 'required|in:daily,weekly,monthly',
            'format' => 'required|string|in:pdf,excel,csv',
            'send_time' => 'nullable|string',
            'recipient_email' => 'nullable|email',
        ]);

        $user = Auth::user();
        $library = $user->library;

        if (!$library) {
            return response()->json(['error' => 'No library assigned.'], 403);
        }

        // Automatically resolve the Super Admin who created this librarian/library
        $superAdmin = self::getSuperAdminFor($user, $library);
        $recipientEmail = $superAdmin ? $superAdmin->email : ($request->recipient_email ?: 'superadmin@smartlib.com');

        $scheduled = new ScheduledReport([
            'library_id' => $library->id,
            'user_id' => $user->id,
            'report_type' => strtolower($request->report_type),
            'frequency' => $request->frequency,
            'format' => strtolower($request->format),
            'recipient_email' => $recipientEmail,
            'send_time' => $request->send_time ?: '08:00',
            'status' => 'active',
            'last_generated_at' => now(),
        ]);

        $scheduled->next_run_at = $scheduled->calculateNextRunAt();
        $scheduled->save();

        // Generate initial report file and dispatch email notification directly to Super Admin
        $generated = self::generateReportFile($scheduled, $library, $user, $superAdmin);

        return response()->json([
            'message' => 'Scheduled report automation saved. Delivered to Super Admin: ' . $recipientEmail,
            'scheduled' => $scheduled,
            'generated' => $generated,
            'super_admin' => $superAdmin ? [
                'name' => $superAdmin->name,
                'email' => $superAdmin->email,
            ] : null,
        ]);
    }

    public function toggle(ScheduledReport $scheduledReport)
    {
        $user = Auth::user();
        if ($scheduledReport->library_id !== $user->library_id) {
            return response()->json(['error' => 'Unauthorized.'], 403);
        }

        $scheduledReport->status = $scheduledReport->status === 'active' ? 'paused' : 'active';
        if ($scheduledReport->status === 'active') {
            $scheduledReport->next_run_at = $scheduledReport->calculateNextRunAt();
        }
        $scheduledReport->save();

        return response()->json([
            'message' => 'Schedule status updated.',
            'status' => $scheduledReport->status,
            'next_run_at' => $scheduledReport->next_run_at ? $scheduledReport->next_run_at->toDateTimeString() : null,
        ]);
    }

    public function destroy(ScheduledReport $scheduledReport)
    {
        $user = Auth::user();
        if ($scheduledReport->library_id !== $user->library_id) {
            return response()->json(['error' => 'Unauthorized.'], 403);
        }

        $scheduledReport->delete();

        return response()->json(['message' => 'Scheduled report entry deleted successfully.']);
    }

    public function downloadReport(GeneratedReport $generatedReport)
    {
        $user = Auth::user();
        if ($generatedReport->library_id !== $user->library_id && !in_array($user->role, ['super_admin', 'owner', 'admin'])) {
            return response()->json(['error' => 'Unauthorized access.'], 403);
        }

        if ($generatedReport->file_path && Storage::disk('public')->exists($generatedReport->file_path)) {
            $path = Storage::disk('public')->path($generatedReport->file_path);
            $mime = $generatedReport->format === 'pdf' ? 'application/pdf' : 'text/csv';
            return response()->download($path, basename($generatedReport->file_path), [
                'Content-Type' => $mime,
            ]);
        }

        return response()->json(['error' => 'Report file not found.'], 404);
    }

    /**
     * Builds report data filtered by reporting period and frequency.
     */
    public static function buildReportData(ScheduledReport $scheduled, $library, $user, ?User $superAdmin = null): array
    {
        $now = Carbon::now();
        $startDate = match ($scheduled->frequency) {
            'daily' => $now->copy()->subHours(24),
            'weekly' => $now->copy()->subDays(7),
            'monthly' => $now->copy()->subDays(30),
            default => $now->copy()->subHours(24),
        };

        $periodText = match ($scheduled->frequency) {
            'daily' => 'Past 24 Hours (' . $startDate->format('M d, H:i') . ' - ' . $now->format('M d, H:i') . ')',
            'weekly' => 'Past 7 Days (' . $startDate->format('M d') . ' - ' . $now->format('M d, Y') . ')',
            'monthly' => 'Past 30 Days (' . $startDate->format('M d') . ' - ' . $now->format('M d, Y') . ')',
            default => 'Past 24 Hours',
        };

        $category = strtolower($scheduled->report_type);
        $headers = [];
        $rows = [];
        $csvRows = [];
        $summaryStats = [];
        $summaryMap = [];

        if (in_array($category, ['bookings', 'booking'])) {
            $headers = ['Student Details', 'Booking Date', 'Seat & Floor', 'Planned Window', 'Check-In / Out', 'Duration', 'Status'];

            $bookings = $library->seatBookings()
                ->with(['user', 'seat.floor'])
                ->where('booking_time', '>=', $startDate)
                ->latest('booking_time')
                ->get();

            // Fallback to recent 30 bookings if none in this precise window
            if ($bookings->isEmpty()) {
                $bookings = $library->seatBookings()
                    ->with(['user', 'seat.floor'])
                    ->latest('booking_time')
                    ->take(30)
                    ->get();
            }

            $total = $bookings->count();
            $checkedIn = $bookings->where('status', 'checked_in')->count();
            $checkedOut = $bookings->where('status', 'checked_out')->count();
            $cancelled = $bookings->where('status', 'cancelled')->count();

            $summaryStats = [
                ['label' => 'Total Bookings', 'value' => $total],
                ['label' => 'Active Sessions', 'value' => $checkedIn],
                ['label' => 'Completed Sessions', 'value' => $checkedOut],
                ['label' => 'Cancelled / Expired', 'value' => $cancelled],
            ];
            $summaryMap = [
                'Total Bookings' => $total,
                'Active Checked-in' => $checkedIn,
                'Completed Sessions' => $checkedOut,
                'Cancelled / Expired' => $cancelled,
            ];

            foreach ($bookings as $b) {
                $studentName = $b->user ? $b->user->name : 'N/A';
                $studentCrn = $b->user ? ($b->user->crn ?? $b->user->email) : 'N/A';
                $bookingDate = $b->booking_time ? $b->booking_time->format('Y-m-d') : 'N/A';
                $seatInfo = ($b->seat ? 'Seat ' . $b->seat->seat_number : 'N/A') . ($b->seat && $b->seat->floor ? ' (' . $b->seat->floor->name . ')' : '');
                $planned = ($b->booking_time ? $b->booking_time->format('H:i') : '--') . ' - ' . ($b->scheduled_end_time ? $b->scheduled_end_time->format('H:i') : '--');
                $actual = ($b->check_in_time ? $b->check_in_time->format('H:i') : '--') . ' - ' . ($b->check_out_time ? $b->check_out_time->format('H:i') : '--');
                $duration = $b->total_minutes ? $b->total_minutes . ' mins' : ($b->check_in_time && $b->check_out_time ? $b->check_in_time->diffInMinutes($b->check_out_time) . ' mins' : '--');
                $status = ucfirst(str_replace('_', ' ', $b->status));

                $rows[] = [
                    'student' => ['name' => $studentName, 'crn' => $studentCrn],
                    'booking_date' => $bookingDate,
                    'seat' => $seatInfo,
                    'planned' => $planned,
                    'actual' => $actual,
                    'duration' => $duration,
                    'status' => $status,
                ];

                $csvRows[] = [
                    $b->id,
                    $studentName,
                    $studentCrn,
                    $seatInfo,
                    $bookingDate,
                    $planned,
                    $actual,
                    $duration,
                    $status,
                ];
            }
        } elseif (in_array($category, ['attendance'])) {
            $headers = ['Student Details', 'Seat Number', 'Check-In Date', 'Time In / Out', 'Duration', 'Status'];
            $bookings = $library->seatBookings()
                ->with(['user', 'seat'])
                ->whereNotNull('check_in_time')
                ->where('check_in_time', '>=', $startDate)
                ->latest('check_in_time')
                ->get();

            if ($bookings->isEmpty()) {
                $bookings = $library->seatBookings()
                    ->with(['user', 'seat'])
                    ->whereNotNull('check_in_time')
                    ->latest('check_in_time')
                    ->take(30)
                    ->get();
            }

            $totalAtt = $bookings->count();
            $currentlyPresent = $bookings->whereNull('check_out_time')->count();

            $summaryStats = [
                ['label' => 'Total Check-ins', 'value' => $totalAtt],
                ['label' => 'Currently Present', 'value' => $currentlyPresent],
                ['label' => 'Completed Visits', 'value' => $totalAtt - $currentlyPresent],
            ];
            $summaryMap = [
                'Total Check-ins' => $totalAtt,
                'Currently Present' => $currentlyPresent,
                'Completed Visits' => $totalAtt - $currentlyPresent,
            ];

            foreach ($bookings as $b) {
                $studentName = $b->user ? $b->user->name : 'N/A';
                $studentCrn = $b->user ? ($b->user->crn ?? $b->user->email) : 'N/A';
                $seatInfo = $b->seat ? 'Seat ' . $b->seat->seat_number : 'N/A';
                $inDate = $b->check_in_time ? $b->check_in_time->format('Y-m-d') : 'N/A';
                $timeInOut = ($b->check_in_time ? $b->check_in_time->format('H:i') : '--') . ' - ' . ($b->check_out_time ? $b->check_out_time->format('H:i') : 'Present');
                $duration = $b->total_minutes ? $b->total_minutes . ' mins' : '--';
                $status = $b->check_out_time ? 'Checked Out' : 'Active Session';

                $rows[] = [
                    'student' => ['name' => $studentName, 'crn' => $studentCrn],
                    'seat' => $seatInfo,
                    'check_in_date' => $inDate,
                    'time_window' => $timeInOut,
                    'duration' => $duration,
                    'status' => $status,
                ];

                $csvRows[] = [
                    $b->id,
                    $studentName,
                    $studentCrn,
                    $seatInfo,
                    $inDate,
                    $timeInOut,
                    $duration,
                    $status,
                ];
            }
        } else {
            // General / Inventory fallback
            $headers = ['Metric / Entity', 'Current Count', 'Status'];
            $totalSeats = $library->seats()->count();
            $availableSeats = $library->seats()->where('status', 'available')->count();
            $activeBookings = $library->seatBookings()->where('status', 'checked_in')->count();
            $totalBooks = $library->books()->count();

            $summaryStats = [
                ['label' => 'Total Seats', 'value' => $totalSeats],
                ['label' => 'Available Seats', 'value' => $availableSeats],
                ['label' => 'Active Bookings', 'value' => $activeBookings],
                ['label' => 'Total Books', 'value' => $totalBooks],
            ];
            $summaryMap = [
                'Total Seats' => $totalSeats,
                'Available Seats' => $availableSeats,
                'Active Bookings' => $activeBookings,
                'Total Books' => $totalBooks,
            ];

            $rows = [
                ['entity' => 'Total Seats', 'count' => $totalSeats, 'status' => 'Configured'],
                ['entity' => 'Available Seats', 'count' => $availableSeats, 'status' => 'Ready'],
                ['entity' => 'Active Checked-in Bookings', 'count' => $activeBookings, 'status' => 'Occupied'],
                ['entity' => 'Total Books in Catalog', 'count' => $totalBooks, 'status' => 'Cataloged'],
            ];

            $csvRows = [
                ['Total Seats', $totalSeats, 'Configured'],
                ['Available Seats', $availableSeats, 'Ready'],
                ['Active Checked-in Bookings', $activeBookings, 'Occupied'],
                ['Total Books in Catalog', $totalBooks, 'Cataloged'],
            ];
        }

        return [
            'periodText' => $periodText,
            'headers' => $headers,
            'rows' => $rows,
            'csvRows' => $csvRows,
            'summaryStats' => $summaryStats,
            'summaryMap' => $summaryMap,
        ];
    }

    /**
     * Generate actual PDF or CSV report file and email to the Super Admin.
     */
    public static function generateReportFile(ScheduledReport $scheduled, $library, $user, ?User $superAdmin = null): GeneratedReport
    {
        if (!$superAdmin) {
            $superAdmin = self::getSuperAdminFor($user, $library);
        }

        $type = ucfirst($scheduled->report_type);
        $freq = ucfirst($scheduled->frequency);
        $safeLibName = Str::slug($library->name);
        $isPdf = strtolower($scheduled->format) === 'pdf';
        $extension = $isPdf ? 'pdf' : 'csv';
        $fileName = "{$safeLibName}_{$scheduled->report_type}_{$scheduled->frequency}_" . date('Y_m_d_His') . ".{$extension}";
        $filePath = "reports/{$fileName}";

        $reportData = self::buildReportData($scheduled, $library, $user, $superAdmin);

        if ($isPdf) {
            $pdf = Pdf::loadView('reports.pdf', [
                'reportTitle' => "{$freq} {$type} Automated Report",
                'scheduled' => $scheduled,
                'library' => $library,
                'librarian' => $user,
                'superAdmin' => $superAdmin,
                'periodText' => $reportData['periodText'],
                'summaryStats' => $reportData['summaryStats'],
                'headers' => $reportData['headers'],
                'rows' => $reportData['rows'],
            ]);
            Storage::disk('public')->put($filePath, $pdf->output());
        } else {
            $fp = fopen('php://temp', 'r+');
            fputcsv($fp, ["SMARTLIB AUTOMATED SCHEDULED REPORT"]);
            fputcsv($fp, ["Library:", $library->name]);
            fputcsv($fp, ["Report Type:", $type]);
            fputcsv($fp, ["Frequency:", $freq]);
            fputcsv($fp, ["Reporting Window:", $reportData['periodText']]);
            fputcsv($fp, ["Super Admin Recipient:", $superAdmin ? "{$superAdmin->name} ({$superAdmin->email})" : $scheduled->recipient_email]);
            fputcsv($fp, ["Scheduled By:", $user ? $user->name : 'System']);
            fputcsv($fp, ["Generated At:", now()->toDateTimeString()]);
            fputcsv($fp, []);

            if (!empty($reportData['summaryMap'])) {
                fputcsv($fp, ["--- QUICK SUMMARY METRICS ---"]);
                foreach ($reportData['summaryMap'] as $k => $v) {
                    fputcsv($fp, [$k, $v]);
                }
                fputcsv($fp, []);
            }

            fputcsv($fp, ["--- DETAILED AUDIT RECORDS ---"]);
            if (in_array(strtolower($scheduled->report_type), ['bookings', 'booking'])) {
                fputcsv($fp, ["Booking ID", "Student Name", "Student CRN / Email", "Seat & Floor", "Booking Date", "Planned Window", "Actual Window", "Duration", "Status"]);
            } else {
                fputcsv($fp, $reportData['headers']);
            }

            foreach ($reportData['csvRows'] as $row) {
                fputcsv($fp, $row);
            }

            rewind($fp);
            $content = stream_get_contents($fp);
            fclose($fp);

            Storage::disk('public')->put($filePath, $content);
        }

        $generated = GeneratedReport::create([
            'scheduled_report_id' => $scheduled->id,
            'library_id' => $library->id,
            'user_id' => $user ? $user->id : null,
            'report_title' => "{$type} {$freq} Automated Report",
            'report_type' => $scheduled->report_type,
            'frequency' => $scheduled->frequency,
            'format' => $scheduled->format,
            'file_path' => $filePath,
        ]);

        // Email delivery directly to the Super Admin
        $targetEmail = $superAdmin ? $superAdmin->email : $scheduled->recipient_email;
        if ($targetEmail) {
            try {
                Mail::to($targetEmail)->send(new ScheduledReportMail(
                    $scheduled,
                    $generated,
                    $superAdmin,
                    ['summary' => $reportData['summaryMap']]
                ));
            } catch (\Throwable $mailErr) {
                Log::warning("Failed to deliver scheduled report email to {$targetEmail}: " . $mailErr->getMessage());
            }
        }

        return $generated;
    }
}
