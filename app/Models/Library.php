<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Floor;
use App\Models\Seat;

class Library extends Model
{
    protected $fillable = [
        'name',
        'description',
        'address',
        'photo',
        'library_map',
        'latitude',
        'longitude',
        'contact_info',
        'special_features',
        'capacity',
        'opening_hours',
        'wifi_password',
        'parking_available',                    
        'is_active',
        'seat_layout_mode',
        'table_capacity',
        'created_by',
    ];

    protected $casts = [
        'contact_info' => 'array',
        'special_features' => 'array',
        'capacity' => 'integer',
        'table_capacity' => 'integer',
        'parking_available' => 'boolean',
        'is_active' => 'boolean',
        'latitude' => 'float',
        'longitude' => 'float',
    ];

    protected $appends = ['photo_url', 'library_map_url', 'library_map_urls', 'is_sample_map', 'average_rating'];

    public function reviews()
    {
        return $this->hasMany(LibraryReview::class);
    }

    public function getAverageRatingAttribute()
    {
        return round($this->reviews()->avg('rating') ?: 0, 1);
    }

    public function getPhotoUrlAttribute()
    {
        if (!$this->photo) {
            return 'https://images.pexels.com/photos/204494/pexels-photo-204494.jpeg?auto=compress&cs=tinysrgb&w=400';
        }

        if (filter_var($this->photo, FILTER_VALIDATE_URL)) {
            return $this->photo;
        }

        $cleanPath = ltrim(preg_replace('/^\/?storage\/?/', '', $this->photo), '/');
        return url('storage/' . $cleanPath);
    }

    public function getLibraryMapUrlsAttribute(): array
    {
        if (!$this->library_map) {
            return [];
        }

        $maps = [];
        if (is_array($this->library_map)) {
            $maps = $this->library_map;
        } else {
            $decoded = json_decode($this->library_map, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $maps = $decoded;
            } else {
                $maps = [$this->library_map];
            }
        }

        $maps = array_values(array_filter($maps, function ($map) {
            return is_string($map) && !empty(trim($map)) && !str_contains($map, 'sample-library-map');
        }));

        if (empty($maps)) {
            return [];
        }

        return array_values(array_map(function ($map) {
            if (filter_var($map, FILTER_VALIDATE_URL)) {
                return $map;
            }
            $cleanPath = ltrim(preg_replace('/^\/?storage\/?/', '', $map), '/');
            return url('storage/' . $cleanPath);
        }, $maps));
    }

    public function getIsSampleMapAttribute(): bool
    {
        return false;
    }

    public function getLibraryMapUrlAttribute()
    {
        $urls = $this->library_map_urls;
        return $urls[0] ?? null;
    }

    public function seats()
    {
        return $this->hasManyThrough(Seat::class, Floor::class);
    }

    public function seatSections()
    {
        return $this->hasMany(SeatSection::class);
    }

    public function studyTables()
    {
        return $this->hasMany(StudyTable::class);
    }

    public function floors()
    {
        return $this->hasMany(Floor::class);
    }

    public function books()
    {
        return $this->hasMany(Book::class);
    }

    public function events()
    {
        return $this->hasMany(Event::class);
    }

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function seatBookings()
    {
        return $this->hasMany(SeatBooking::class);
    }

    public function operatingHours()
    {
        return $this->hasMany(LibraryOperatingHour::class);
    }

    public function facilities()
    {
        return $this->hasMany(LibraryFacility::class)->orderBy('order');
    }

    public function rules()
    {
        return $this->hasMany(LibraryRule::class)->orderBy('order');
    }

    /**
     * Get the exact closing Carbon datetime for a given reference time.
     */
    public function getClosingTimeFor(\Carbon\Carbon $referenceTime = null): ?\Carbon\Carbon
    {
        $time = $referenceTime ? $referenceTime->copy() : now();
        $dayOfWeek = $time->format('l');

        $this->loadMissing('operatingHours');
        $operatingHour = $this->operatingHours->firstWhere('day_of_week', $dayOfWeek);

        if (!$operatingHour || !$operatingHour->is_open) {
            // Check if overnight shift from yesterday is still open
            $yesterday = (clone $time)->subDay()->format('l');
            $yOperating = $this->operatingHours->firstWhere('day_of_week', $yesterday);
            if ($yOperating && $yOperating->is_open) {
                $yOpenStr = strlen($yOperating->open_time) === 5 ? $yOperating->open_time . ':00' : $yOperating->open_time;
                $yCloseStr = strlen($yOperating->close_time) === 5 ? $yOperating->close_time . ':00' : $yOperating->close_time;
                try {
                    $yOpenAt = \Carbon\Carbon::createFromFormat('H:i:s', $yOpenStr, $time->timezone)->setDate($time->year, $time->month, $time->day)->subDay();
                    $yCloseAt = \Carbon\Carbon::createFromFormat('H:i:s', $yCloseStr, $time->timezone)->setDate($time->year, $time->month, $time->day);
                    if ($yCloseAt->lte($yOpenAt)) {
                        $yCloseAt->addDay();
                    }
                    if ($time->gte($yOpenAt) && $time->lt($yCloseAt)) {
                        return $yCloseAt;
                    }
                } catch (\Exception $e) {}
            }
            return null;
        }

        $openStr = strlen($operatingHour->open_time) === 5 ? $operatingHour->open_time . ':00' : $operatingHour->open_time;
        $closeStr = strlen($operatingHour->close_time) === 5 ? $operatingHour->close_time . ':00' : $operatingHour->close_time;

        try {
            $openAt = \Carbon\Carbon::createFromFormat('H:i:s', $openStr, $time->timezone)->setDate($time->year, $time->month, $time->day);
            $closeAt = \Carbon\Carbon::createFromFormat('H:i:s', $closeStr, $time->timezone)->setDate($time->year, $time->month, $time->day);

            if ($closeAt->lte($openAt)) {
                $closeAt->addDay();
            }

            // Check if early morning before open time, belonging to yesterday's overnight shift
            if ($time->lt($openAt)) {
                $yesterday = (clone $time)->subDay()->format('l');
                $yOperating = $this->operatingHours->firstWhere('day_of_week', $yesterday);
                if ($yOperating && $yOperating->is_open) {
                    $yOpenStr = strlen($yOperating->open_time) === 5 ? $yOperating->open_time . ':00' : $yOperating->open_time;
                    $yCloseStr = strlen($yOperating->close_time) === 5 ? $yOperating->close_time . ':00' : $yOperating->close_time;
                    $yOpenAt = \Carbon\Carbon::createFromFormat('H:i:s', $yOpenStr, $time->timezone)->setDate($time->year, $time->month, $time->day)->subDay();
                    $yCloseAt = \Carbon\Carbon::createFromFormat('H:i:s', $yCloseStr, $time->timezone)->setDate($time->year, $time->month, $time->day);
                    if ($yCloseAt->lte($yOpenAt)) {
                        $yCloseAt->addDay();
                    }
                    if ($time->gte($yOpenAt) && $time->lt($yCloseAt)) {
                        return $yCloseAt;
                    }
                }
            }

            return $closeAt;
        } catch (\Exception $e) {
            return null;
        }
    }

    /**
     * Check whether the library is open at a given moment.
     */
    public function isOpenAt(\Carbon\Carbon $referenceTime = null): bool
    {
        $time = $referenceTime ? $referenceTime->copy() : now();
        $closingTime = $this->getClosingTimeFor($time);
        if (!$closingTime) return false;

        return $time->lt($closingTime);
    }
}
