<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Schedule auto-checkout of expired bookings every minute
Schedule::command('bookings:auto-checkout')->everyMinute();

// Schedule automated reports runner every minute
Schedule::command('reports:send-scheduled')->everyMinute();
