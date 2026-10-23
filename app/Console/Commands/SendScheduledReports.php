<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\ScheduledReport;
use App\Http\Controllers\Librarian\ScheduledReportController as LibrarianScheduledController;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;

class SendScheduledReports extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'reports:send-scheduled {--force : Force execute all active schedules regardless of time}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Process due automated scheduled reports and deliver them to Super Admins.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $now = Carbon::now();
        $this->info("Scanning scheduled reports at: {$now->toDateTimeString()}");

        $query = ScheduledReport::where('status', 'active')
            ->with(['library', 'user']);

        if (!$this->option('force')) {
            $query->where(function ($q) use ($now) {
                $q->whereNull('next_run_at')
                  ->orWhere('next_run_at', '<=', $now);
            });
        }

        $schedules = $query->get();

        if ($schedules->isEmpty()) {
            $this->info('No scheduled reports are due for execution at this time.');
            return Command::SUCCESS;
        }

        $this->info("Found {$schedules->count()} scheduled report(s) to process.");

        foreach ($schedules as $scheduled) {
            $library = $scheduled->library;
            $user = $scheduled->user;

            if (!$library) {
                $this->warn("Skipping schedule ID {$scheduled->id}: Library not found.");
                continue;
            }

            try {
                // Prevent duplicate rapid runs (must be at least 5 minutes apart unless forced)
                if (!$this->option('force') && $scheduled->last_generated_at && $scheduled->last_generated_at->diffInMinutes($now) < 5) {
                    $this->line("Schedule ID {$scheduled->id} was already executed recently. Skipping.");
                    continue;
                }

                $superAdmin = LibrarianScheduledController::getSuperAdminFor($user, $library);

                $this->info("Generating {$scheduled->frequency} {$scheduled->report_type} ({$scheduled->format}) for {$library->name} -> " . ($superAdmin ? $superAdmin->email : $scheduled->recipient_email));

                $generated = LibrarianScheduledController::generateReportFile($scheduled, $library, $user, $superAdmin);

                $nextRun = $scheduled->calculateNextRunAt($now);
                $scheduled->update([
                    'last_generated_at' => $now,
                    'next_run_at' => $nextRun,
                ]);

                $this->info("Successfully generated report #{$generated->id}. Next run scheduled for: {$nextRun->toDateTimeString()}");
            } catch (\Throwable $e) {
                Log::error("Failed to run scheduled report #{$scheduled->id}: " . $e->getMessage(), [
                    'trace' => $e->getTraceAsString(),
                ]);
                $this->error("Error processing schedule ID {$scheduled->id}: " . $e->getMessage());
            }
        }

        $this->info('Scheduled reports processing complete.');
        return Command::SUCCESS;
    }
}
