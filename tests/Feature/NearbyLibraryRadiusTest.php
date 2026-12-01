<?php

namespace Tests\Feature;

use App\Models\Library;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class NearbyLibraryRadiusTest extends TestCase
{
    use RefreshDatabase;

    public function test_nearby_endpoint_excludes_libraries_outside_requested_radius(): void
    {
        $student = User::create([
            'name' => 'Radius Student',
            'email' => 'radius@test.com',
            'password' => bcrypt('password'),
            'role' => 'student',
            'is_active' => true,
        ]);

        Sanctum::actingAs($student);

        // User at Lahore center: 31.5204, 74.3587
        $near = Library::create([
            'name' => 'Near Lahore Hub',
            'address' => 'Gulberg, Lahore',
            'latitude' => 31.5380,
            'longitude' => 74.3587, // ~1.96 km
            'is_active' => true,
        ]);

        $mid = Library::create([
            'name' => 'Model Town Outer Hub',
            'address' => 'Lahore Ring Rd',
            'latitude' => 31.6800,
            'longitude' => 74.3587, // ~17.7 km
            'is_active' => true,
        ]);

        $far = Library::create([
            'name' => 'Far Islamabad Branch',
            'address' => 'F-7, Islamabad',
            'latitude' => 33.6844,
            'longitude' => 73.0479, // ~269 km
            'is_active' => true,
        ]);

        // Request within 50 km -> should exclude Far Islamabad Branch
        $response50 = $this->getJson('/api/student/libraries/nearby?lat=31.5204&lng=74.3587&radius_km=50');
        $response50->assertStatus(200);
        $names50 = collect($response50->json())->pluck('name')->all();
        $this->assertEquals(['Near Lahore Hub', 'Model Town Outer Hub'], $names50);

        // Request within 10 km -> should only return Near Lahore Hub
        $response10 = $this->getJson('/api/student/libraries/nearby?lat=31.5204&lng=74.3587&radius_km=10');
        $response10->assertStatus(200);
        $names10 = collect($response10->json())->pluck('name')->all();
        $this->assertEquals(['Near Lahore Hub'], $names10);

        // Ensure near and mid IDs exist so variables are used cleanly
        $this->assertNotEquals($near->id, $far->id);
        $this->assertNotEquals($mid->id, $far->id);
    }
}
