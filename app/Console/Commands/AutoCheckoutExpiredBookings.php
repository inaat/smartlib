<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Carbon\Carbon;
use App\Models\SeatBooking;
use App\Models\Notification;

class AutoCheckoutExpiredBookings extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'bookings:auto-checkout';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Automatically checkout expired bookings, check out students when library closes, and update seat status';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $checkedInBefore = SeatBooking::where('status', 'checked_in')->count();
        $bookedBefore = SeatBooking::where('status', 'booked')->count();

        SeatBooking::cancelExpiredBookings();

        $checkedInAfter = SeatBooking::where('status', 'checked_in')->count();
        $bookedAfter = SeatBooking::where('status', 'booked')->count();

        $checkedOut = max(0, $checkedInBefore - $checkedInAfter);
        $cancelled = max(0, $bookedBefore - $bookedAfter);

        $this->info("Auto-checked out {$checkedOut} bookings and auto-cancelled {$cancelled} unclaimed bookings.");
        return 0;
    }
}
