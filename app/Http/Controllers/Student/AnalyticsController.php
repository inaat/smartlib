<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\SeatBooking;
use App\Models\BookReservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

class AnalyticsController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();

        $timeRange = $request->input('timeRange', $request->input('range', 'this_month'));

        $startDate = match ($timeRange) {
            'today' => Carbon::today()->startOfDay(),
            'yesterday' => Carbon::yesterday()->startOfDay(),
            'this_week', 'week' => Carbon::now()->startOfWeek(),
            'this_month', 'month' => Carbon::now()->startOfMonth(),
            'last_30_days' => Carbon::now()->subDays(29)->startOfDay(),
            'last_month' => Carbon::now()->subMonth()->startOfMonth(),
            'this_year', 'year' => Carbon::now()->startOfYear(),
            'custom' => ($request->filled('from_date') ? Carbon::parse($request->from_date)->startOfDay() : Carbon::today()->startOfDay()),
            'all' => Carbon::create(2020, 1, 1)->startOfDay(),
            default => Carbon::now()->startOfMonth(),
        };

        $endDate = match ($timeRange) {
            'yesterday' => Carbon::yesterday()->endOfDay(),
            'this_week', 'week' => Carbon::now()->endOfWeek(),
            'last_month' => Carbon::now()->subMonth()->endOfMonth(),
            'this_month', 'month' => Carbon::now()->endOfMonth(),
            'this_year', 'year' => Carbon::now()->endOfYear(),
            'custom' => ($request->filled('to_date') ? Carbon::parse($request->to_date)->endOfDay() : Carbon::now()->endOfDay()),
            default => Carbon::now()->endOfDay(),
        };

        // Bookings in this time range
        $bookings = SeatBooking::where('seat_bookings.user_id', $user->id)
            ->where(function ($q) use ($startDate, $endDate) {
                $q->whereBetween('seat_bookings.booking_time', [$startDate, $endDate])
                  ->orWhereBetween('seat_bookings.check_in_time', [$startDate, $endDate])
                  ->orWhereBetween('seat_bookings.created_at', [$startDate, $endDate]);
            })
            ->where('seat_bookings.status', '!=', 'cancelled')
            ->get();

        // 1. Calculate Real Study Hours
        $totalStudyHours = 0;
        foreach ($bookings as $b) {
            $totalStudyHours += $this->getBookingStudyHours($b);
        }
        $totalStudyHours = round($totalStudyHours, 1);

        // 2. Calculate Study Streak
        $streakData = method_exists($user, 'calculateStudyStreak') ? $user->calculateStudyStreak() : ['current_streak' => 0];
        $studyStreak = $streakData['current_streak'] ?? 0;

        // 3. Calculate Real Focus Consistency (Discipline Score)
        $totalBookingsCount = $bookings->count();
        $attendedCount = $bookings->filter(function ($b) {
            return in_array($b->status, ['checked_in', 'checked_out', 'completed', 'active']) || !empty($b->check_in_time);
        })->count();

        if ($totalBookingsCount > 0) {
            $ratio = $attendedCount / $totalBookingsCount;
            $focusConsistency = (int)min(100, round(($ratio * 80) + (min($studyStreak, 7) / 7 * 20)));
        } elseif ($studyStreak > 0) {
            $focusConsistency = (int)min(100, $studyStreak * 20);
        } else {
            $focusConsistency = 0;
        }

        $focusConsistencyLabel = match (true) {
            $focusConsistency >= 85 => 'High Study Discipline',
            $focusConsistency >= 70 => 'Consistent Learner',
            $focusConsistency >= 50 => 'Building Habit',
            $focusConsistency > 0 => 'Getting Started',
            default => 'No Study Activity',
        };

        // 4. Calculate Real Peak Study Time
        $analysisBookings = $bookings->isNotEmpty() 
            ? $bookings 
            : SeatBooking::where('user_id', $user->id)->where('status', '!=', 'cancelled')->get();

        $hourBuckets = [
            'Morning' => ['count' => 0, 'range' => '08:00 AM - 12:00 PM'],
            'Afternoon' => ['count' => 0, 'range' => '12:00 PM - 05:00 PM'],
            'Evening' => ['count' => 0, 'range' => '05:00 PM - 09:00 PM'],
            'Night' => ['count' => 0, 'range' => '09:00 PM - 01:00 AM'],
        ];

        foreach ($analysisBookings as $b) {
            $dt = Carbon::parse($b->check_in_time ?? $b->booking_time ?? $b->created_at);
            $hour = $dt->hour;
            if ($hour >= 5 && $hour < 12) {
                $hourBuckets['Morning']['count']++;
            } elseif ($hour >= 12 && $hour < 17) {
                $hourBuckets['Afternoon']['count']++;
            } elseif ($hour >= 17 && $hour < 21) {
                $hourBuckets['Evening']['count']++;
            } else {
                $hourBuckets['Night']['count']++;
            }
        }

        $maxBucketCount = 0;
        $peakStudyTime = 'Flexible';
        $peakHoursRange = 'No study sessions recorded';

        foreach ($hourBuckets as $bName => $bData) {
            if ($bData['count'] > $maxBucketCount) {
                $maxBucketCount = $bData['count'];
                $peakStudyTime = $bName;
                $peakHoursRange = $bData['range'];
            }
        }

        // Stats summary
        $stats = [
            'total_bookings' => $totalBookingsCount,
            'total_study_hours' => $totalStudyHours,
            'active_reservations' => BookReservation::where('user_id', $user->id)
                ->whereBetween('created_at', [$startDate, $endDate])
                ->active()
                ->count(),
            'study_streak' => $studyStreak,
            'loyalty_points' => $user->loyalty_points ?? 0,
            'focus_consistency' => $focusConsistency,
            'focus_consistency_label' => $focusConsistencyLabel,
            'peak_study_time' => $peakStudyTime,
            'peak_study_hours_range' => $peakHoursRange,
        ];

        // 5. Calculate Real Study Hours & Sessions Trends
        $studyHoursTrend = [];
        $monthlyTrends = [];

        if (in_array($timeRange, ['this_week', 'week'])) {
            $startOfWeek = Carbon::now()->startOfWeek();
            for ($i = 0; $i < 7; $i++) {
                $day = $startOfWeek->copy()->addDays($i);
                $dayStart = $day->copy()->startOfDay();
                $dayEnd = $day->copy()->endOfDay();

                $dayBookings = $bookings->filter(function ($b) use ($dayStart, $dayEnd) {
                    $bt = Carbon::parse($b->check_in_time ?? $b->booking_time ?? $b->created_at);
                    return $bt->between($dayStart, $dayEnd);
                });

                $dayHours = 0;
                foreach ($dayBookings as $b) {
                    $dayHours += $this->getBookingStudyHours($b);
                }

                $trendItem = [
                    'day' => $day->format('D'),
                    'label' => $day->format('D'),
                    'date' => $day->format('Y-m-d'),
                    'hours' => round($dayHours, 1),
                    'sessions' => $dayBookings->count(),
                    'count' => $dayBookings->count(),
                ];

                $studyHoursTrend[] = $trendItem;
                $monthlyTrends[] = $trendItem;
            }
        } elseif (in_array($timeRange, ['this_month', 'month'])) {
            $startOfMonth = Carbon::now()->startOfMonth();
            $daysInMonth = Carbon::now()->daysInMonth;
            
            // Group month into 4 or 5 clean weeks
            $weekRanges = [
                ['start' => 1, 'end' => 7, 'label' => 'Week-1'],
                ['start' => 8, 'end' => 14, 'label' => 'Week-2'],
                ['start' => 15, 'end' => 21, 'label' => 'Week-3'],
                ['start' => 22, 'end' => 28, 'label' => 'Week-4'],
            ];
            if ($daysInMonth > 28) {
                $weekRanges[] = ['start' => 29, 'end' => $daysInMonth, 'label' => 'Week-5'];
            }

            foreach ($weekRanges as $wr) {
                $wStart = $startOfMonth->copy()->day($wr['start'])->startOfDay();
                $wEnd = $startOfMonth->copy()->day($wr['end'])->endOfDay();

                $wBookings = $bookings->filter(function ($b) use ($wStart, $wEnd) {
                    $bt = Carbon::parse($b->check_in_time ?? $b->booking_time ?? $b->created_at);
                    return $bt->between($wStart, $wEnd);
                });

                $wHours = 0;
                foreach ($wBookings as $b) {
                    $wHours += $this->getBookingStudyHours($b);
                }

                $trendItem = [
                    'day' => $wr['label'],
                    'label' => $wr['label'],
                    'date' => $wStart->format('Y-m-d'),
                    'hours' => round($wHours, 1),
                    'sessions' => $wBookings->count(),
                    'count' => $wBookings->count(),
                ];

                $studyHoursTrend[] = $trendItem;
                $monthlyTrends[] = $trendItem;
            }
        } elseif ($timeRange === 'last_30_days') {
            $start = Carbon::now()->subDays(29)->startOfDay();
            // 4 intervals of ~7-8 days
            $intervals = [
                ['start' => 0, 'days' => 7, 'label' => 'Week-1'],
                ['start' => 7, 'days' => 7, 'label' => 'Week-2'],
                ['start' => 14, 'days' => 7, 'label' => 'Week-3'],
                ['start' => 21, 'days' => 9, 'label' => 'Week-4'],
            ];

            foreach ($intervals as $inv) {
                $invStart = $start->copy()->addDays($inv['start'])->startOfDay();
                $invEnd = $invStart->copy()->addDays($inv['days'] - 1)->endOfDay();

                $invBookings = $bookings->filter(function ($b) use ($invStart, $invEnd) {
                    $bt = Carbon::parse($b->check_in_time ?? $b->booking_time ?? $b->created_at);
                    return $bt->between($invStart, $invEnd);
                });

                $invHours = 0;
                foreach ($invBookings as $b) {
                    $invHours += $this->getBookingStudyHours($b);
                }

                $trendItem = [
                    'day' => $inv['label'],
                    'label' => $inv['label'],
                    'date' => $invStart->format('Y-m-d'),
                    'hours' => round($invHours, 1),
                    'sessions' => $invBookings->count(),
                    'count' => $invBookings->count(),
                ];

                $studyHoursTrend[] = $trendItem;
                $monthlyTrends[] = $trendItem;
            }
        } else {
            // All Time or Year (12 months)
            $startOfYear = Carbon::now()->subMonths(11)->startOfMonth();
            for ($m = 0; $m < 12; $m++) {
                $monthDate = $startOfYear->copy()->addMonths($m);
                $monthStart = $monthDate->copy()->startOfMonth();
                $monthEnd = $monthDate->copy()->endOfMonth();

                $monthBookings = $bookings->filter(function ($b) use ($monthStart, $monthEnd) {
                    $bt = Carbon::parse($b->check_in_time ?? $b->booking_time ?? $b->created_at);
                    return $bt->between($monthStart, $monthEnd);
                });

                $monthHours = 0;
                foreach ($monthBookings as $b) {
                    $monthHours += $this->getBookingStudyHours($b);
                }

                $trendItem = [
                    'day' => $monthDate->format('M'),
                    'label' => $monthDate->format('M Y'),
                    'date' => $monthDate->format('Y-m-01'),
                    'hours' => round($monthHours, 1),
                    'sessions' => $monthBookings->count(),
                    'count' => $monthBookings->count(),
                ];

                $studyHoursTrend[] = $trendItem;
                $monthlyTrends[] = $trendItem;
            }
        }

        // 6. Calculate Real Top Study Spots
        $topLibraries = SeatBooking::where('seat_bookings.user_id', $user->id)
            ->where(function ($q) use ($startDate, $endDate) {
                $q->whereBetween('seat_bookings.booking_time', [$startDate, $endDate])
                  ->orWhereBetween('seat_bookings.created_at', [$startDate, $endDate]);
            })
            ->join('libraries', 'seat_bookings.library_id', '=', 'libraries.id')
            ->selectRaw('libraries.id, libraries.name, COUNT(*) as bookings_count')
            ->groupBy('libraries.id', 'libraries.name')
            ->orderBy('bookings_count', 'desc')
            ->take(5)
            ->get();

        $totalSpotSessions = $topLibraries->sum('bookings_count') ?: 1;

        $topStudySpots = $topLibraries->map(function ($lib) use ($user, $startDate, $endDate, $totalSpotSessions) {
            $libBookings = SeatBooking::where('user_id', $user->id)
                ->where('library_id', $lib->id)
                ->where(function ($q) use ($startDate, $endDate) {
                    $q->whereBetween('booking_time', [$startDate, $endDate])
                      ->orWhereBetween('created_at', [$startDate, $endDate]);
                })
                ->where('status', '!=', 'cancelled')
                ->get();

            $hours = 0;
            foreach ($libBookings as $b) {
                $hours += $this->getBookingStudyHours($b);
            }

            $percentage = round($lib->bookings_count / $totalSpotSessions, 2);

            return [
                'id' => $lib->id,
                'name' => $lib->name,
                'sessions' => (int)$lib->bookings_count,
                'hours' => round($hours, 1),
                'percentage' => $percentage,
            ];
        });

        // 7. Recent Bookings in selected time range
        $recentBookings = SeatBooking::with(['library', 'seat'])
            ->where('seat_bookings.user_id', $user->id)
            ->where(function ($q) use ($startDate, $endDate) {
                $q->whereBetween('seat_bookings.booking_time', [$startDate, $endDate])
                  ->orWhereBetween('seat_bookings.created_at', [$startDate, $endDate]);
            })
            ->latest('seat_bookings.created_at')
            ->take(50)
            ->get();

        return response()->json([
            'stats' => $stats,
            'studyHoursTrend' => $studyHoursTrend,
            'monthlyTrends' => $monthlyTrends,
            'topLibraries' => $topLibraries,
            'topStudySpots' => $topStudySpots,
            'recentBookings' => $recentBookings,
            'timeRange' => $timeRange,
        ]);
    }

    private function getBookingStudyHours($booking)
    {
        if (!empty($booking->total_minutes) && $booking->total_minutes > 0) {
            return round($booking->total_minutes / 60, 2);
        }
        if (!empty($booking->check_in_time) && !empty($booking->check_out_time)) {
            $start = Carbon::parse($booking->check_in_time);
            $end = Carbon::parse($booking->check_out_time);
            return round($start->diffInMinutes($end, true) / 60, 2);
        }
        if (!empty($booking->check_in_time) && in_array($booking->status, ['active', 'checked_in'])) {
            $start = Carbon::parse($booking->check_in_time);
            return round($start->diffInMinutes(now(), true) / 60, 2);
        }
        if (!empty($booking->booking_time) && !empty($booking->scheduled_end_time) && in_array($booking->status, ['completed', 'checked_out'])) {
            $start = Carbon::parse($booking->booking_time);
            $end = Carbon::parse($booking->scheduled_end_time);
            return round($start->diffInMinutes($end, true) / 60, 2);
        }
        return 0.0;
    }
}
