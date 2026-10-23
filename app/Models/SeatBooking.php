<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SeatBooking extends Model
{
    protected $fillable = [
        'user_id',
        'seat_id',
        'library_id',
        'booking_time',
        'check_in_time',
        'check_out_time',
        'scheduled_end_time',
        'extended_until',
        'extension_count',
        'status',
        'qr_scanned',
        'qr_scanned_at',
        'total_minutes',
    ];

    protected $casts = [
        'booking_time' => 'datetime',
        'check_in_time' => 'datetime',
        'check_out_time' => 'datetime',
        'scheduled_end_time' => 'datetime',
        'extended_until' => 'datetime',
        'qr_scanned_at' => 'datetime',
        'qr_scanned' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function seat()
    {
        return $this->belongsTo(Seat::class);
    }

    public function library()
    {
        return $this->belongsTo(Library::class);
    }

    /**
     * Lazy auto-checkout checked-in seats when session ends or library closes,
     * and cancel booked seats that have exceeded their 15 minute check-in window or library closed.
     */
    public static function cancelExpiredBookings()
    {
        $now = now();

        // ─── 1. AUTO-CHECKOUT ACTIVE CHECKED-IN SESSIONS ────────────────────
        $checkedInBookings = self::where('status', 'checked_in')
            ->with(['seat.floor.library.operatingHours', 'library.operatingHours'])
            ->get();

        foreach ($checkedInBookings as $booking) {
            $isExpired = $booking->scheduled_end_time && \Carbon\Carbon::parse($booking->scheduled_end_time)->lte($now);
            $isLibraryClosed = false;

            $library = $booking->library ?? ($booking->seat && $booking->seat->floor ? $booking->seat->floor->library : null);
            $closeAt = null;
            if ($library) {
                $closeAt = $library->getClosingTimeFor($now);
                if (!$closeAt || $now->gte($closeAt)) {
                    $isLibraryClosed = true;
                }
            }

            if ($isExpired || $isLibraryClosed) {
                $effectiveCheckoutTime = $now;
                if ($isLibraryClosed && $closeAt && $closeAt->lt($now)) {
                    $effectiveCheckoutTime = $closeAt;
                }

                $totalMins = $booking->check_in_time 
                    ? \Carbon\Carbon::parse($booking->check_in_time)->diffInMinutes($effectiveCheckoutTime, true)
                    : 0;

                $booking->update([
                    'status' => 'checked_out',
                    'check_out_time' => $effectiveCheckoutTime,
                    'total_minutes' => $totalMins,
                ]);

                if ($booking->seat) {
                    $otherActive = self::where('seat_id', $booking->seat_id)
                        ->whereIn('status', ['booked', 'checked_in'])
                        ->where('id', '!=', $booking->id)
                        ->exists();

                    if (!$otherActive) {
                        $booking->seat->update(['status' => 'available']);
                        self::notifyNextInQueue($booking);
                    }
                }

                try {
                    $reason = $isLibraryClosed
                        ? 'the library has closed for the day.'
                        : 'your scheduled reservation duration has ended.';
                    \App\Models\Notification::send(
                        $booking->user_id,
                        'booking',
                        'Session Completed & Auto Checked-Out 🏁',
                        "You have been automatically checked out from Seat " . ($booking->seat->seat_number ?? 'N/A') . " because {$reason}",
                        $booking
                    );
                } catch (\Exception $e) {}
            }
        }

        // ─── 2. AUTO-CANCEL UNCLAIMED BOOKED SEATS ─────────────────────────
        $maxCheckinMins = (int)\App\Models\SystemSetting::get('max_checkin_time_minutes', 15);
        if ($maxCheckinMins <= 0) $maxCheckinMins = 15;

        $expiredBookings = self::where('status', 'booked')
            ->with(['seat.floor.library.operatingHours', 'library.operatingHours'])
            ->get();

        foreach ($expiredBookings as $booking) {
            $isGracePeriodExpired = \Carbon\Carbon::parse($booking->booking_time)->lte($now->copy()->subMinutes($maxCheckinMins));
            $isLibraryClosed = false;

            $library = $booking->library ?? ($booking->seat && $booking->seat->floor ? $booking->seat->floor->library : null);
            if ($library) {
                $closeAt = $library->getClosingTimeFor($now);
                if (!$closeAt || $now->gte($closeAt)) {
                    $isLibraryClosed = true;
                }
            }

            if ($isGracePeriodExpired || $isLibraryClosed) {
                $booking->update([
                    'status' => 'cancelled',
                ]);

                if ($booking->seat) {
                    $otherActive = self::where('seat_id', $booking->seat_id)
                        ->whereIn('status', ['booked', 'checked_in'])
                        ->where('id', '!=', $booking->id)
                        ->exists();

                    if (!$otherActive) {
                        $booking->seat->update(['status' => 'available']);
                        self::notifyNextInQueue($booking);
                    }
                }

                try {
                    $reason = $isLibraryClosed
                        ? 'the library has closed.'
                        : "you did not check in within {$maxCheckinMins} minutes.";
                    \App\Models\Notification::send(
                        $booking->user_id,
                        'booking',
                        'Booking Auto-Cancelled',
                        "Your booking for seat " . ($booking->seat->seat_number ?? 'N/A') . " was automatically cancelled because {$reason}",
                        $booking
                    );
                } catch (\Exception $e) {}
            }
        }

        // ─── 3. AUTO-RECONCILE ALL SEATS IN DATABASE ────────────────────────
        // Reconcile seats whose DB status became stale (e.g. marked occupied/reserved without active bookings)
        $activeOccupiedSeatIds = self::where('status', 'checked_in')
            ->whereNull('check_out_time')
            ->pluck('seat_id')
            ->toArray();

        $activeReservedSeatIds = self::where('status', 'booked')
            ->whereNull('check_out_time')
            ->pluck('seat_id')
            ->toArray();

        // Reset any non-maintenance seats that have no active bookings to 'available'
        Seat::where('status', '!=', 'maintenance')
            ->where(function($q) use ($activeOccupiedSeatIds, $activeReservedSeatIds) {
                $q->where('status', 'occupied')->whereNotIn('id', $activeOccupiedSeatIds)
                  ->orWhere('status', 'reserved')->whereNotIn('id', $activeReservedSeatIds);
            })
            ->update(['status' => 'available']);

        // Ensure active checked-in seats are marked occupied
        if (!empty($activeOccupiedSeatIds)) {
            Seat::whereIn('id', $activeOccupiedSeatIds)
                ->where('status', '!=', 'maintenance')
                ->where('status', '!=', 'occupied')
                ->update(['status' => 'occupied']);
        }

        // Ensure active booked seats are marked reserved
        if (!empty($activeReservedSeatIds)) {
            Seat::whereIn('id', $activeReservedSeatIds)
                ->where('status', '!=', 'maintenance')
                ->where('status', '!=', 'reserved')
                ->update(['status' => 'reserved']);
        }
    }

    /**
     * Notify next student waiting in queue when a seat is freed.
     */
    public static function notifyNextInQueue($booking)
    {
        if (!$booking || !$booking->seat_id) return;

        $nextInQueue = SmartQueue::where('seat_id', $booking->seat_id)
            ->where('status', 'waiting')
            ->orderBy('queue_position', 'asc')
            ->first();

        if ($nextInQueue) {
            $holdMins = (int)\App\Models\SystemSetting::get('queue_hold_minutes', 5);
            if ($holdMins <= 0) $holdMins = 5;

            $nextInQueue->update([
                'status' => 'notified',
                'notified_at' => now(),
                'claim_expires_at' => now()->addMinutes($holdMins),
            ]);

            try {
                \App\Models\Notification::send(
                    $nextInQueue->user_id,
                    'queue',
                    'Priority Seat Claim Available!',
                    "Seat " . ($booking->seat->seat_number ?? '') . " is now free. You have {$holdMins} minutes to reserve your seat.",
                    $booking->seat
                );
            } catch (\Exception $e) {}
        }
    }
}

