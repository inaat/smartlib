<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Pre-compute password hash once for optimal execution performance
        $passwordHash = Hash::make('password');

        // 1. Create Owner / Executive Admin
        DB::table('users')->updateOrInsert(
            ['email' => 'owner@smartlib.com'],
            [
                'name' => 'ICAP Executive Administrator',
                'password' => $passwordHash,
                'role' => 'owner',
                'status' => 'approved',
                'is_active' => true,
                'phone' => '+92 300 0000001',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/85.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );

        $owner = DB::table('users')->where('email', 'owner@smartlib.com')->first();
        $ownerId = $owner ? $owner->id : 1;

        // 2. Create ICAP Super Admins
        $superAdmins = [
            1 => [
                'name' => 'ICAP Directorate of Student Affairs',
                'email' => 'superadmin1@smartlib.com',
                'phone' => '+92 300 0000002',
                'pic' => 'https://randomuser.me/api/portraits/men/75.jpg',
            ],
            2 => [
                'name' => 'Muhammad Bilal Khan (ICAP Examination)',
                'email' => 'superadmin2@smartlib.com',
                'phone' => '+92 300 0000003',
                'pic' => 'https://randomuser.me/api/portraits/men/76.jpg',
            ],
            3 => [
                'name' => 'Ayesha Siddiqui (ICAP Education & Training)',
                'email' => 'superadmin3@smartlib.com',
                'phone' => '+92 300 0000004',
                'pic' => 'https://randomuser.me/api/portraits/women/75.jpg',
            ],
        ];

        foreach ($superAdmins as $sa) {
            DB::table('users')->updateOrInsert(
                ['email' => $sa['email']],
                [
                    'name' => $sa['name'],
                    'password' => $passwordHash,
                    'role' => 'super_admin',
                    'status' => 'approved',
                    'is_active' => true,
                    'phone' => $sa['phone'],
                    'profile_picture' => $sa['pic'],
                    'created_by' => $ownerId,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }

        $superAdmin = DB::table('users')->where('email', 'superadmin1@smartlib.com')->first();
        $superAdminId = $superAdmin ? $superAdmin->id : 2;

        // 3. Create ICAP Librarians
        $librarians = [
            1 => [
                'name' => 'Muhammad Rashid (Chief Librarian)',
                'email' => 'librarian1@smartlib.com',
                'phone' => '+92 42 111 000 422',
                'pic' => 'https://randomuser.me/api/portraits/men/61.jpg',
            ],
            2 => [
                'name' => 'Tariq Mehmood (Senior Librarian)',
                'email' => 'librarian2@smartlib.com',
                'phone' => '+92 21 111 000 422',
                'pic' => 'https://randomuser.me/api/portraits/men/62.jpg',
            ],
            3 => [
                'name' => 'Shahida Parveen (Regional Librarian)',
                'email' => 'librarian3@smartlib.com',
                'phone' => '+92 51 111 000 422',
                'pic' => 'https://randomuser.me/api/portraits/women/65.jpg',
            ],
        ];

        foreach ($librarians as $lib) {
            DB::table('users')->updateOrInsert(
                ['email' => $lib['email']],
                [
                    'name' => $lib['name'],
                    'password' => $passwordHash,
                    'role' => 'librarian',
                    'status' => 'approved',
                    'is_active' => true,
                    'phone' => $lib['phone'],
                    'profile_picture' => $lib['pic'],
                    'created_by' => $superAdminId,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }

        // 4. Create Primary Showcase Student: Asif Ali
        DB::table('users')->updateOrInsert(
            ['email' => 'student@smartlib.com'],
            [
                'name' => 'Asif Ali',
                'password' => $passwordHash,
                'role' => 'student',
                'status' => 'approved',
                'is_active' => true,
                'phone' => '+92 300 8472910',
                'crn' => '123456',
                'gender' => 'male',
                'ca_level' => 'CAF',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/32.jpg',
                'trial_used' => true,
                'created_at' => now()->subDays(60),
                'updated_at' => now(),
            ]
        );

        // 5. Create Authentic Pakistani CA Students (student1 to student10)
        $pakistaniStudents = [
            1 => [
                'name' => 'Muhammad Bilal',
                'gender' => 'male',
                'ca_level' => 'CAF',
                'phone' => '+92 300 1234561',
                'crn' => 'CRN-134901',
                'pic' => 'https://randomuser.me/api/portraits/men/1.jpg',
            ],
            2 => [
                'name' => 'Fatima Zahra',
                'gender' => 'female',
                'ca_level' => 'PRC',
                'phone' => '+92 333 5566778',
                'crn' => 'CRN-142905',
                'pic' => 'https://randomuser.me/api/portraits/women/1.jpg',
            ],
            3 => [
                'name' => 'Hamza Tariq',
                'gender' => 'male',
                'ca_level' => 'Final',
                'phone' => '+92 321 3456783',
                'crn' => 'CRN-118452',
                'pic' => 'https://randomuser.me/api/portraits/men/2.jpg',
            ],
            4 => [
                'name' => 'Zainab Noor',
                'gender' => 'female',
                'ca_level' => 'CAF',
                'phone' => '+92 334 9900112',
                'crn' => 'CRN-146112',
                'pic' => 'https://randomuser.me/api/portraits/women/2.jpg',
            ],
            5 => [
                'name' => 'Usman Ghani',
                'gender' => 'male',
                'ca_level' => 'PRC',
                'phone' => '+92 312 5678905',
                'crn' => 'CRN-146723',
                'pic' => 'https://randomuser.me/api/portraits/men/3.jpg',
            ],
            6 => [
                'name' => 'Maryam Javed',
                'gender' => 'female',
                'ca_level' => 'Final',
                'phone' => '+92 346 4455667',
                'crn' => 'CRN-145028',
                'pic' => 'https://randomuser.me/api/portraits/women/3.jpg',
            ],
            7 => [
                'name' => 'Zeeshan Haider',
                'gender' => 'male',
                'ca_level' => 'CAF',
                'phone' => '+92 334 7890127',
                'crn' => 'CRN-137845',
                'pic' => 'https://randomuser.me/api/portraits/men/4.jpg',
            ],
            8 => [
                'name' => 'Nimra Akram',
                'gender' => 'female',
                'ca_level' => 'PRC',
                'phone' => '+92 324 8899001',
                'crn' => 'CRN-147321',
                'pic' => 'https://randomuser.me/api/portraits/women/4.jpg',
            ],
            9 => [
                'name' => 'Saad Haroon',
                'gender' => 'male',
                'ca_level' => 'Final',
                'phone' => '+92 346 9012349',
                'crn' => 'CRN-112367',
                'pic' => 'https://randomuser.me/api/portraits/men/5.jpg',
            ],
            10 => [
                'name' => 'Anum Fatima',
                'gender' => 'female',
                'ca_level' => 'CAF',
                'phone' => '+92 301 2345671',
                'crn' => 'CRN-143890',
                'pic' => 'https://randomuser.me/api/portraits/women/5.jpg',
            ],
        ];

        foreach ($pakistaniStudents as $i => $st) {
            $trialUsed = $i % 3 == 0;
            $trialStarted = $trialUsed ? now()->subDays(rand(10, 30)) : null;

            DB::table('users')->updateOrInsert(
                ['email' => "student{$i}@smartlib.com"],
                [
                    'name' => $st['name'],
                    'password' => $passwordHash,
                    'phone' => $st['phone'],
                    'crn' => $st['crn'],
                    'role' => 'student',
                    'status' => 'approved',
                    'is_active' => true,
                    'gender' => $st['gender'],
                    'ca_level' => $st['ca_level'],
                    'profile_picture' => $st['pic'],
                    'trial_used' => $trialUsed,
                    'trial_started_at' => $trialStarted,
                    'trial_ends_at' => $trialStarted ? $trialStarted->copy()->addDays(7) : null,
                    'created_at' => now()->subDays(rand(5, 60)),
                    'updated_at' => now(),
                ]
            );
        }
    }
}
