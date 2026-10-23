<?php

namespace Tests\Feature;

use App\Models\Floor;
use App\Models\Library;
use App\Models\Seat;
use App\Models\SeatSection;
use App\Models\SeatSubsection;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SeatOverrideGenderAndToggleTest extends TestCase
{
    use RefreshDatabase;

    public function test_gender_restriction_on_override_requests_and_librarian_toggle()
    {
        // 1. Create a Library
        $library = Library::create([
            'name' => 'City Central Library',
            'address' => '123 Main St',
            'capacity' => 100,
            'is_active' => true,
            'special_features' => [
                'settings' => [
                    'allowOverrideRequests' => true,
                ]
            ]
        ]);

        $floor = Floor::create([
            'library_id' => $library->id,
            'floor_number' => 1,
            'name' => '1st Floor',
        ]);

        // Boys section
        $boysSection = SeatSection::create([
            'library_id' => $library->id,
            'floor_id' => $floor->id,
            'name' => 'Boys Section',
            'gender' => 'male',
            'academic_level' => 'all',
        ]);

        // Subsections in Boys section
        $boysCfapSub = SeatSubsection::create([
            'section_id' => $boysSection->id,
            'library_id' => $library->id,
            'floor_id' => $floor->id,
            'name' => 'CFAP',
            'gender' => 'male',
            'academic_level' => 'CFAP',
        ]);

        // Girls section
        $girlsSection = SeatSection::create([
            'library_id' => $library->id,
            'floor_id' => $floor->id,
            'name' => 'Girls Section',
            'gender' => 'female',
            'academic_level' => 'all',
        ]);

        // Subsection in Girls section
        $girlsCfapSub = SeatSubsection::create([
            'section_id' => $girlsSection->id,
            'library_id' => $library->id,
            'floor_id' => $floor->id,
            'name' => 'CFAP',
            'gender' => 'female',
            'academic_level' => 'CFAP',
        ]);

        // Create seats
        $seatInBoysCfap = Seat::create([
            'floor_id' => $floor->id,
            'section_id' => $boysSection->id,
            'subsection_id' => $boysCfapSub->id,
            'seat_number' => 'B-CFAP-1',
            'status' => 'available',
        ]);

        $seatInGirlsCfap = Seat::create([
            'floor_id' => $floor->id,
            'section_id' => $girlsSection->id,
            'subsection_id' => $girlsCfapSub->id,
            'seat_number' => 'G-CFAP-1',
            'status' => 'available',
        ]);

        // Create Male PRC Student
        $maleStudent = User::create([
            'name' => 'John Doe',
            'email' => 'john@test.com',
            'password' => bcrypt('password'),
            'role' => 'student',
            'gender' => 'male',
            'ca_level' => 'PRC',
            'is_active' => true,
        ]);

        // Create Librarian
        $librarian = User::create([
            'name' => 'Alice Librarian',
            'email' => 'librarian@test.com',
            'password' => bcrypt('password'),
            'role' => 'librarian',
            'library_id' => $library->id,
            'is_active' => true,
        ]);

        // Test A: Male student attempting override request for seat in Girls section
        Sanctum::actingAs($maleStudent);
        $responseGirls = $this->postJson('/api/student/bookings/override-requests', [
            'seat_id' => $seatInGirlsCfap->id,
        ]);

        $responseGirls->assertStatus(403);
        $this->assertStringContainsString('Gender restriction cannot be overridden', $responseGirls->json('message'));

        // Test B: Librarian toggles override requests OFF
        Sanctum::actingAs($librarian);
        $toggleOffResponse = $this->postJson('/api/librarian/override-requests/toggle', [
            'enabled' => false,
        ]);

        $toggleOffResponse->assertStatus(200);
        $this->assertFalse($toggleOffResponse->json('allow_override_requests'));

        // Verify seats layout reflects disabled status
        Sanctum::actingAs($maleStudent);
        $seatsResponse = $this->getJson("/api/student/libraries/{$library->id}/seats");
        $seatsResponse->assertStatus(200);
        $this->assertFalse($seatsResponse->json('library.override_requests_enabled'));

        // Test C: Male student attempting override request for seat in Boys section while disabled
        $responseDisabled = $this->postJson('/api/student/bookings/override-requests', [
            'seat_id' => $seatInBoysCfap->id,
        ]);

        $responseDisabled->assertStatus(403);
        $this->assertStringContainsString('disabled', $responseDisabled->json('message'));

        // Test D: Librarian toggles override requests back ON
        Sanctum::actingAs($librarian);
        $toggleOnResponse = $this->postJson('/api/librarian/override-requests/toggle', [
            'enabled' => true,
        ]);

        $toggleOnResponse->assertStatus(200);
        $this->assertTrue($toggleOnResponse->json('allow_override_requests'));

        // Test E: Male student sending override request for seat in Boys section
        Sanctum::actingAs($maleStudent);
        $responseBoys = $this->postJson('/api/student/bookings/override-requests', [
            'seat_id' => $seatInBoysCfap->id,
        ]);

        $responseBoys->assertStatus(201);
        $this->assertTrue($responseBoys->json('success'));
    }
}
