<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasApiTokens, SoftDeletes, HasRoles;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'phone',
        'crn',
        'gender',
        'role',
        'ca_level',
        'is_active',
        'trial_used',
        'trial_started_at',
        'trial_ends_at',
        'created_by',
        'library_id',
        'status',
        'profile_picture',
        'current_streak',
        'max_streak',
        'last_checkin_date',
        'last_streak_date',
        'loyalty_points',
        'weekly_goal_hours',
        'monthly_goal_hours',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var list<string>
     */
    protected $appends = [
        'profile_photo_url',
    ];

    public function getProfilePhotoUrlAttribute(): ?string
    {
        if ($this->profile_picture) {
            if (str_starts_with($this->profile_picture, 'http://') || str_starts_with($this->profile_picture, 'https://')) {
                return $this->profile_picture;
            }
            return url('storage/' . ltrim($this->profile_picture, '/'));
        }
        return null;
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
            'trial_used' => 'boolean',
            'trial_started_at' => 'datetime',
            'trial_ends_at' => 'datetime',
        ];
    }

    /**
     * Get the library ID for the librarian.
     */
    public function getLibraryIdAttribute()
    {
        return ($this->attributes['library_id'] ?? null) ?: $this->libraries->first()?->id;
    }

    /**
     * Get the library model for the librarian.
     */
    public function getLibraryAttribute()
    {
        return $this->library()->first() ?: $this->libraries->first();
    }

    public function library()
    {
        return $this->belongsTo(Library::class);
    }

    // Relationships
    public function libraries()
    {
        return $this->belongsToMany(Library::class, 'library_librarian')
            ->withPivot('permissions')
            ->withTimestamps();
    }

    public function userSubscriptions()
    {
        return $this->hasMany(UserSubscription::class);
    }

    public function activeSubscription()
    {
        return $this->hasOne(UserSubscription::class)
            ->where('status', 'active')
            ->where('expires_at', '>', now());
    }

    public function pendingOrder()
    {
        return $this->hasOne(Order::class)
            ->where('status', 'pending');
    }


    public function seatBookings()
    {
        return $this->hasMany(SeatBooking::class);
    }

    public function attendance()
    {
        return $this->hasMany(Attendance::class);
    }

    public function studyStreak()
    {
        return $this->hasOne(StudyStreak::class);
    }

    public function pomodoroSessions()
    {
        return $this->hasMany(PomodoroSession::class);
    }

    public function habits()
    {
        return $this->hasMany(Habit::class);
    }

    public function digitalBooks()
    {
        return $this->hasMany(DigitalBook::class);
    }

    public function communityGroups()
    {
        return $this->belongsToMany(CommunityGroup::class, 'group_members')
            ->withPivot('role', 'joined_at', 'is_muted')
            ->withTimestamps();
    }

    public function supportTickets()
    {
        return $this->hasMany(SupportTicket::class);
    }

    public function achievements()
    {
        return $this->belongsToMany(Achievement::class, 'user_achievements')
            ->withPivot('earned_at', 'progress_value', 'notified')
            ->withTimestamps();
    }

    public function eventRegistrations()
    {
        return $this->hasMany(EventRegistration::class);
    }

    public function bookReservations()
    {
        return $this->hasMany(BookReservation::class);
    }



    public function violations()
    {
        return $this->hasMany(UserViolation::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function createdUsers()
    {
        return $this->hasMany(User::class, 'created_by');
    }

    public function loyaltyTransactions()
    {
        return $this->hasMany(LoyaltyTransaction::class);
    }

    public function bans()
    {
        return $this->hasMany(Ban::class, 'user_id');
    }

    /**
     * Check if user is banned from a specific library or globally by their SuperAdmin.
     */
    public function isBannedFrom($libraryId)
    {
        $query = $this->bans()->where(function ($q) use ($libraryId) {
            $q->where('library_id', $libraryId)
              ->orWhereNotNull('super_admin_id'); // Global ban by SuperAdmin
        })->where(function ($q) {
            $q->whereNull('expires_at')
              ->orWhere('expires_at', '>', now());
        });

        return $query->exists();
    }

    /**
     * Dynamically calculate study streak based on actual attendance & seat booking records.
     */
    public function calculateStudyStreak(): array
    {
        $attendanceDates = Attendance::where('user_id', $this->id)
            ->whereNotNull('date')
            ->pluck('date')
            ->map(function ($d) {
                return \Carbon\Carbon::parse($d)->toDateString();
            });

        $bookingDates = SeatBooking::where('user_id', $this->id)
            ->whereIn('status', ['checked_in', 'checked_out'])
            ->whereNotNull('check_in_time')
            ->get()
            ->map(function ($b) {
                return \Carbon\Carbon::parse($b->check_in_time)->toDateString();
            });

        $allDates = $attendanceDates->merge($bookingDates)
            ->unique()
            ->sortDesc()
            ->values();

        if ($allDates->isEmpty()) {
            return [
                'current_streak' => 0,
                'max_streak' => $this->max_streak ?? 0,
            ];
        }

        $today = \Carbon\Carbon::today()->toDateString();
        $yesterday = \Carbon\Carbon::yesterday()->toDateString();

        $latestDate = $allDates->first();

        // If the latest checkin/attendance date is before yesterday, streak is broken (0).
        if ($latestDate < $yesterday) {
            if ($this->current_streak !== 0) {
                $this->current_streak = 0;
                $this->save();
            }
            return [
                'current_streak' => 0,
                'max_streak' => $this->max_streak ?? 0,
            ];
        }

        // Count consecutive days backward starting from latestDate
        $currentStreak = 0;
        $expectedDate = \Carbon\Carbon::parse($latestDate);

        foreach ($allDates as $dateStr) {
            if ($dateStr === $expectedDate->toDateString()) {
                $currentStreak++;
                $expectedDate->subDay();
            } else {
                break;
            }
        }

        $maxStreak = max($currentStreak, $this->max_streak ?? 0);

        if ($this->current_streak !== $currentStreak || $this->max_streak !== $maxStreak || $this->last_streak_date !== $latestDate) {
            $this->current_streak = $currentStreak;
            $this->max_streak = $maxStreak;
            $this->last_streak_date = $latestDate;
            $this->save();
        }

        return [
            'current_streak' => $currentStreak,
            'max_streak' => $maxStreak,
        ];
    }

    /**
     * Completely delete/purge a SuperAdmin user and all associated libraries,
     * librarians, students, bookings, attendance, reports, and related records.
     */
    public static function purgeSuperAdmin(User $superAdmin): void
    {
        if ($superAdmin->role !== 'super_admin') {
            $superAdmin->tokens()->delete();
            $superAdmin->forceDelete();
            return;
        }

        $superAdminId = $superAdmin->id;

        // 1. Get all libraries created by or linked to this SuperAdmin
        $libraries = Library::where('created_by', $superAdminId)->get();
        $libraryIds = $libraries->pluck('id')->toArray();

        // 2. Get all librarians and students created by or assigned to these libraries
        $usersToPurge = User::withTrashed()
            ->where('id', '!=', $superAdminId)
            ->where(function ($query) use ($superAdminId, $libraryIds) {
                $query->where('created_by', $superAdminId);
                if (!empty($libraryIds)) {
                    $query->orWhereIn('library_id', $libraryIds);
                }
            })
            ->get();

        foreach ($usersToPurge as $u) {
            $u->tokens()->delete();
            $u->forceDelete();
        }

        // 3. Delete all libraries and related child records
        foreach ($libraries as $library) {
            SeatBooking::where('library_id', $library->id)->delete();
            Attendance::where('library_id', $library->id)->delete();
            LibraryReview::where('library_id', $library->id)->delete();
            ScheduledReport::where('library_id', $library->id)->delete();
            Book::where('library_id', $library->id)->delete();
            Event::where('library_id', $library->id)->delete();
            Floor::where('library_id', $library->id)->delete();
            SeatSection::where('library_id', $library->id)->delete();
            StudyTable::where('library_id', $library->id)->delete();
            LibraryOperatingHour::where('library_id', $library->id)->delete();
            LibraryFacility::where('library_id', $library->id)->delete();
            LibraryRule::where('library_id', $library->id)->delete();
            Ban::where('library_id', $library->id)->delete();

            $library->delete();
        }

        // 4. Delete any bans set by or for this SuperAdmin
        Ban::where('super_admin_id', $superAdminId)->orWhere('banned_by', $superAdminId)->delete();

        // 5. Finally purge the SuperAdmin tokens & account
        $superAdmin->tokens()->delete();
        $superAdmin->forceDelete();
    }
}

