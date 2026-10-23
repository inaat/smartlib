<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ScheduledReport extends Model
{
    protected $fillable = [
        'library_id',
        'user_id',
        'report_type',
        'frequency',
        'format',
        'recipient_email',
        'send_time',
        'status',
        'last_generated_at',
        'next_run_at',
    ];

    protected $casts = [
        'last_generated_at' => 'datetime',
        'next_run_at' => 'datetime',
    ];

    public function library(): BelongsTo
    {
        return $this->belongsTo(Library::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function generatedReports(): HasMany
    {
        return $this->hasMany(GeneratedReport::class);
    }

    public function calculateNextRunAt($fromTime = null): \Carbon\Carbon
    {
        $base = $fromTime ? \Carbon\Carbon::parse($fromTime) : \Carbon\Carbon::now();
        $timeParts = explode(':', $this->send_time ?: '08:00');
        $hour = (int) ($timeParts[0] ?? 8);
        $minute = (int) ($timeParts[1] ?? 0);

        if ($this->frequency === 'daily') {
            $next = $base->copy()->setTime($hour, $minute, 0);
            if ($next->lte($base)) {
                $next->addDay();
            }
            return $next;
        }

        if ($this->frequency === 'weekly') {
            $next = $base->copy()->next(\Carbon\Carbon::MONDAY)->setTime($hour, $minute, 0);
            if ($base->isMonday() && $base->copy()->setTime($hour, $minute, 0)->gt($base)) {
                $next = $base->copy()->setTime($hour, $minute, 0);
            }
            return $next;
        }

        if ($this->frequency === 'monthly') {
            $next = $base->copy()->startOfMonth()->setTime($hour, $minute, 0);
            if ($next->lte($base)) {
                $next = $base->copy()->addMonth()->startOfMonth()->setTime($hour, $minute, 0);
            }
            return $next;
        }

        return $base->copy()->addDay()->setTime($hour, $minute, 0);
    }
}
