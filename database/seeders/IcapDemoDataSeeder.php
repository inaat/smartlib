<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;
use App\Models\User;
use App\Models\Library;
use App\Models\Floor;
use App\Models\SeatSection;
use App\Models\Seat;
use App\Models\Book;
use App\Models\BookReservation;
use App\Models\SeatBooking;
use App\Models\SubscriptionPlan;
use App\Models\UserSubscription;
use App\Models\Event;
use App\Models\LibraryReview;

class IcapDemoDataSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->info('🚀 Starting ICAP Demo Data Seeding...');
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');

        // Precompute default password hash once for optimal execution speed
        $defaultPassword = Hash::make('password');

        try {

        // ---------------------------------------------------------------------
        // 1. UPDATE / ENSURE ADMIN USERS
        // ---------------------------------------------------------------------
        $this->command->info('👤 Configuring Super Admin and Owner...');
        
        $owner = User::find(1);
        if ($owner) {
            $owner->update([
                'name' => 'ICAP Executive Administrator',
                'email' => 'owner@smartlib.com',
                'role' => 'owner',
                'status' => 'approved',
                'is_active' => true,
                'phone' => '+92 300 0000001',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/85.jpg',
            ]);
        }

        $superAdmin = User::find(2);
        if ($superAdmin) {
            $superAdmin->update([
                'name' => 'ICAP Directorate of Student Affairs',
                'email' => 'superadmin1@smartlib.com',
                'role' => 'super_admin',
                'status' => 'approved',
                'is_active' => true,
                'phone' => '+92 300 0000002',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/75.jpg',
            ]);
        }
        $superAdminId = $superAdmin ? $superAdmin->id : 2;

        // ---------------------------------------------------------------------
        // 2. CREATE / UPDATE 10 ICAP LIBRARIES ACROSS PAKISTAN
        // ---------------------------------------------------------------------
        $this->command->info('🏛️ Setting up 10 ICAP Regional Libraries...');

        $librariesData = [
            1 => [
                'existing_id' => 6, // Keep existing ID 6 for Lahore
                'name' => 'ICAP Regional Library, Gulberg Lahore',
                'description' => 'Flagship Punjab regional study center with quiet study halls, CAF & CFAP dedicated wings, and high-speed digital research terminals.',
                'address' => '155-156, West Wood Colony, Gulberg III, Lahore, Punjab',
                'latitude' => 31.52040000,
                'longitude' => 74.35870000,
                'capacity' => 150,
                'opening_hours' => '08:00 AM - 10:00 PM',
                'wifi_password' => 'icap-lhr-fast',
                'incharge' => 'Muhammad Rashid',
                'email' => 'librarian1@smartlib.com',
                'phone' => '+92 42 111 000 422',
            ],
            2 => [
                'existing_id' => null,
                'name' => 'ICAP Central Library, Clifton Karachi',
                'description' => 'Flagship ICAP Head Office library housing comprehensive historical archives, IFRS standards, and over 150 ergonomic study carrels.',
                'address' => 'Chartered Accountants Avenue, Block 8, Clifton, Karachi, Sindh',
                'latitude' => 24.81940000,
                'longitude' => 67.03190000,
                'capacity' => 180,
                'opening_hours' => '08:00 AM - 11:00 PM',
                'wifi_password' => 'icap-clifton-net',
                'incharge' => 'Tariq Mehmood',
                'email' => 'librarian.clifton@smartlib.com',
                'phone' => '+92 21 111 000 422',
            ],
            3 => [
                'existing_id' => null,
                'name' => 'ICAP Regional Library, Sector G-8/4 Islamabad',
                'description' => 'Modern federal capital study center with scenic Margalla views, dedicated study pods, and seminar conference rooms.',
                'address' => 'Sector G-8/4, Mauve Area, Islamabad, ICT',
                'latitude' => 33.69310000,
                'longitude' => 73.03720000,
                'capacity' => 120,
                'opening_hours' => '08:00 AM - 10:00 PM',
                'wifi_password' => 'icap-isb-wifi',
                'incharge' => 'Shahida Parveen',
                'email' => 'librarian.isb@smartlib.com',
                'phone' => '+92 51 111 000 422',
            ],
            4 => [
                'existing_id' => null,
                'name' => 'ICAP City Center Library, M.A. Jinnah Road Karachi',
                'description' => 'Central Karachi city library conveniently accessible for evening trainees and corporate students.',
                'address' => 'Al-Falah Court, Off M.A. Jinnah Road, Saddar, Karachi, Sindh',
                'latitude' => 24.86150000,
                'longitude' => 67.00990000,
                'capacity' => 90,
                'opening_hours' => '08:30 AM - 09:30 PM',
                'wifi_password' => 'icap-city-wifi',
                'incharge' => 'Nasir Khan',
                'email' => 'librarian.citykhi@smartlib.com',
                'phone' => '+92 21 3241 5530',
            ],
            5 => [
                'existing_id' => null,
                'name' => 'ICAP Regional Library, Civil Lines Faisalabad',
                'description' => 'State-of-the-art facility serving textile and industrial hub CA students with full air conditioning and silent zones.',
                'address' => '36-Z, Commercial Area, Civil Lines, Faisalabad, Punjab',
                'latitude' => 31.41800000,
                'longitude' => 73.07900000,
                'capacity' => 85,
                'opening_hours' => '08:00 AM - 09:30 PM',
                'wifi_password' => 'icap-fsd-connect',
                'incharge' => 'Usman Farooq',
                'email' => 'librarian.fsd@smartlib.com',
                'phone' => '+92 41 853 0170',
            ],
            6 => [
                'existing_id' => null,
                'name' => 'ICAP Regional Library, Abdali Road Multan',
                'description' => 'Comprehensive Southern Punjab CA resource hub with individual cabins and digital e-learning stations.',
                'address' => 'Khan Centre, 82-Abdali Road, Multan, Punjab',
                'latitude' => 30.19840000,
                'longitude' => 71.46870000,
                'capacity' => 80,
                'opening_hours' => '08:00 AM - 09:00 PM',
                'wifi_password' => 'icap-multan-wifi',
                'incharge' => 'Sajid Hussain',
                'email' => 'librarian.multan@smartlib.com',
                'phone' => '+92 61 451 0421',
            ],
            7 => [
                'existing_id' => null,
                'name' => 'ICAP Regional Library, University Town Peshawar',
                'description' => 'Khyber Pakhtunkhwa regional study hub providing quiet atmosphere and comprehensive chartered accountancy literature.',
                'address' => 'House 13-B, Old Jamrud Road, University Town, Peshawar, KP',
                'latitude' => 34.00860000,
                'longitude' => 71.51260000,
                'capacity' => 75,
                'opening_hours' => '08:30 AM - 09:00 PM',
                'wifi_password' => 'icap-psw-wifi',
                'incharge' => 'Zahid Ali',
                'email' => 'librarian.psw@smartlib.com',
                'phone' => '+92 91 570 3334',
            ],
            8 => [
                'existing_id' => null,
                'name' => 'ICAP Regional Library, Samungli Road Quetta',
                'description' => 'Balochistan regional center equipped with continuous power backup, heating, and CA digital library access.',
                'address' => 'Civic Centre, Samungli Road, Quetta, Balochistan',
                'latitude' => 30.17980000,
                'longitude' => 66.97500000,
                'capacity' => 65,
                'opening_hours' => '09:00 AM - 08:30 PM',
                'wifi_password' => 'icap-qta-wifi',
                'incharge' => 'Abdul Qadeer',
                'email' => 'librarian.quetta@smartlib.com',
                'phone' => '+92 81 283 2626',
            ],
            9 => [
                'existing_id' => null,
                'name' => 'ICAP Regional Library, Satellite Town Gujranwala',
                'description' => 'Serving CA students and trainees of Gujranwala, Sialkot, and Gujrat with modern study carrels and discussion pods.',
                'address' => 'Block A, Satellite Town, Gujranwala, Punjab',
                'latitude' => 32.18770000,
                'longitude' => 74.19450000,
                'capacity' => 70,
                'opening_hours' => '08:30 AM - 09:00 PM',
                'wifi_password' => 'icap-grw-wifi',
                'incharge' => 'Imran Baig',
                'email' => 'librarian.grw@smartlib.com',
                'phone' => '+92 55 384 1000',
            ],
            10 => [
                'existing_id' => null,
                'name' => 'ICAP Regional Library, Saddar Hyderabad',
                'description' => 'Premier study destination for interior Sindh CA aspirants, with quiet reading spaces and rich physical book collections.',
                'address' => 'Auto Bhan Road, Saddar, Hyderabad, Sindh',
                'latitude' => 25.39600000,
                'longitude' => 68.35780000,
                'capacity' => 65,
                'opening_hours' => '08:30 AM - 09:00 PM',
                'wifi_password' => 'icap-hyd-wifi',
                'incharge' => 'Farhan Sheikh',
                'email' => 'librarian.hyd@smartlib.com',
                'phone' => '+92 22 278 1234',
            ],
        ];

        $createdLibraries = [];
        $librariansMap = [];

        foreach ($librariesData as $index => $data) {
            $libId = null;
            if (!empty($data['existing_id'])) {
                $lib = Library::find($data['existing_id']);
                if ($lib) {
                    $lib->update([
                        'name' => $data['name'],
                        'description' => $data['description'],
                        'address' => $data['address'],
                        'latitude' => $data['latitude'],
                        'longitude' => $data['longitude'],
                        'capacity' => $data['capacity'],
                        'opening_hours' => $data['opening_hours'],
                        'wifi_password' => $data['wifi_password'],
                        'parking_available' => true,
                        'is_active' => true,
                        'created_by' => $superAdminId,
                        'contact_info' => json_encode(['phone' => $data['phone'], 'email' => $data['email'], 'incharge' => $data['incharge']]),
                        'special_features' => json_encode(['High-Speed Wi-Fi', 'Air Conditioned', 'Power Sockets', 'Silent Study', 'Prayer Area']),
                    ]);
                    $libId = $lib->id;
                }
            }

            if (!$libId) {
                // Check if already created by name
                $existing = Library::where('name', $data['name'])->first();
                if ($existing) {
                    $libId = $existing->id;
                } else {
                    $libId = DB::table('libraries')->insertGetId([
                        'name' => $data['name'],
                        'description' => $data['description'],
                        'address' => $data['address'],
                        'latitude' => $data['latitude'],
                        'longitude' => $data['longitude'],
                        'capacity' => $data['capacity'],
                        'opening_hours' => $data['opening_hours'],
                        'wifi_password' => $data['wifi_password'],
                        'parking_available' => true,
                        'current_occupancy' => rand(15, 35),
                        'is_active' => true,
                        'seat_layout_mode' => 'grid',
                        'table_capacity' => 4,
                        'seat_layout_shape' => 'rectangle',
                        'created_by' => $superAdminId,
                        'contact_info' => json_encode(['phone' => $data['phone'], 'email' => $data['email'], 'incharge' => $data['incharge']]),
                        'special_features' => json_encode(['High-Speed Wi-Fi', 'Air Conditioned', 'Power Sockets', 'Silent Study', 'Prayer Area']),
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }

            $createdLibraries[$index] = $libId;
            $libPic = ($index === 3) 
                ? 'https://randomuser.me/api/portraits/women/65.jpg' 
                : 'https://randomuser.me/api/portraits/men/' . (60 + $index) . '.jpg';
            $librariansMap[$index] = [
                'name' => $data['incharge'],
                'email' => $data['email'],
                'phone' => $data['phone'],
                'profile_picture' => $libPic,
                'library_id' => $libId,
            ];

            // 1. Operating Hours (Monday - Sunday)
            $daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
            foreach ($daysOfWeek as $day) {
                DB::table('library_operating_hours')->updateOrInsert(
                    ['library_id' => $libId, 'day_of_week' => $day],
                    [
                        'is_open' => true,
                        'open_time' => '06:00:00',
                        'close_time' => '23:59:59',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]
                );
            }

            // 2. Facilities
            $facilities = [
                ['name' => 'High-Speed Optical Fiber Wi-Fi (100 Mbps)', 'icon' => 'wifi', 'description' => 'Unrestricted broadband internet for ICAP online portal, LMS, and research.'],
                ['name' => 'Silent Air-Conditioned Halls', 'icon' => 'wind', 'description' => 'Strict noise-controlled environment with chilled climate control.'],
                ['name' => 'Dedicated Power Sockets', 'icon' => 'zap', 'description' => 'Universal laptop and smartphone charging ports at every individual study desk.'],
                ['name' => 'CA Digital E-Library & Question Bank', 'icon' => 'monitor', 'description' => 'Terminals loaded with past ICAP papers, examiner comments, and study packs.'],
                ['name' => 'Discussion & Syndicate Rooms', 'icon' => 'users', 'description' => 'Acoustic-dampened rooms for group discussions and mock presentations.'],
                ['name' => 'Photocopier & High-Speed Scanner', 'icon' => 'printer', 'description' => 'On-site subsidised printing and scanning facility for students.'],
                ['name' => 'Prayer & Namaz Facility', 'icon' => 'heart', 'description' => 'Clean, carpeted, and air-conditioned prayer area with separate wudu.'],
                ['name' => 'Solar UPS Backup Power', 'icon' => 'sun', 'description' => 'Uninterrupted 24/7 power supply with zero load-shedding downtime.'],
            ];

            foreach ($facilities as $order => $fac) {
                DB::table('library_facilities')->updateOrInsert(
                    ['library_id' => $libId, 'name' => $fac['name']],
                    [
                        'icon' => $fac['icon'],
                        'is_available' => true,
                        'description' => $fac['description'],
                        'order' => $order + 1,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]
                );
            }

            // 3. Rules
            $rules = [
                ['type' => 'general', 'rule_text' => 'Maintain complete silence in all silent reading zones. Mobile phones must be switched to silent.', 'order' => 1],
                ['type' => 'general', 'rule_text' => 'Valid ICAP Registration Card (CRN) must be produced upon security verification.', 'order' => 2],
                ['type' => 'booking', 'rule_text' => 'Check in via QR scan at your seat within 15 minutes of booking start time to avoid auto-cancellation.', 'order' => 3],
                ['type' => 'booking', 'rule_text' => 'Maximum continuous seat reservation is 6 hours, extendable up to 3 times per day subject to availability.', 'order' => 4],
                ['type' => 'conduct', 'rule_text' => 'Food, snacks, and open drinks are strictly prohibited inside reading halls (sealed water bottles permitted).', 'order' => 5],
            ];

            foreach ($rules as $r) {
                DB::table('library_rules')->updateOrInsert(
                    ['library_id' => $libId, 'order' => $r['order']],
                    [
                        'type' => $r['type'],
                        'rule_text' => $r['rule_text'],
                        'is_active' => true,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]
                );
            }

            // 4. Booking Rules
            DB::table('booking_rules')->updateOrInsert(
                ['library_id' => $libId],
                [
                    'max_booking_hours' => 6,
                    'min_extension_minutes' => 15,
                    'max_extensions_per_day' => 3,
                    'late_checkin_minutes' => 15,
                    'auto_cancel_minutes' => 30,
                    'no_show_time_limit' => 15,
                    'require_qr_scan' => true,
                    'max_delay_minutes' => 15,
                    'auto_checkout_enabled' => true,
                    'smart_queue_enabled' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );

            // 5. Floors, Sections, Seats
            $existingFloors = Floor::where('library_id', $libId)->count();
            if ($existingFloors === 0) {
                // Create 2 floors
                $floor1Id = DB::table('floors')->insertGetId([
                    'library_id' => $libId,
                    'name' => 'Ground Floor - PRC & Foundation Hall',
                    'level' => 0,
                    'type' => 'quiet_zone',
                    'capacity' => 60,
                    'order' => 1,
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $floor2Id = DB::table('floors')->insertGetId([
                    'library_id' => $libId,
                    'name' => 'First Floor - CAF & CFAP Advanced Wing',
                    'level' => 1,
                    'type' => 'discussion_area',
                    'capacity' => 70,
                    'order' => 2,
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Create Sections for Floor 1
                $sec1 = DB::table('seat_sections')->insertGetId([
                    'library_id' => $libId,
                    'floor_id' => $floor1Id,
                    'name' => 'Silent Reading Desks',
                    'total_seats' => 12,
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $sec2 = DB::table('seat_sections')->insertGetId([
                    'library_id' => $libId,
                    'floor_id' => $floor1Id,
                    'name' => 'Girls-Only Focus Zone',
                    'total_seats' => 8,
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Create Sections for Floor 2
                $sec3 = DB::table('seat_sections')->insertGetId([
                    'library_id' => $libId,
                    'floor_id' => $floor2Id,
                    'name' => 'CAF Advanced Study Wing',
                    'total_seats' => 10,
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $sec4 = DB::table('seat_sections')->insertGetId([
                    'library_id' => $libId,
                    'floor_id' => $floor2Id,
                    'name' => 'Executive & Research Cabins',
                    'total_seats' => 6,
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Populate seats
                $seatSectionsConfig = [
                    ['floor_id' => $floor1Id, 'section_id' => $sec1, 'prefix' => 'G-S', 'count' => 12, 'type' => 'open'],
                    ['floor_id' => $floor1Id, 'section_id' => $sec2, 'prefix' => 'G-GF', 'count' => 8, 'type' => 'open'],
                    ['floor_id' => $floor2Id, 'section_id' => $sec3, 'prefix' => 'F1-C', 'count' => 10, 'type' => 'open'],
                    ['floor_id' => $floor2Id, 'section_id' => $sec4, 'prefix' => 'F1-CB', 'count' => 6, 'type' => 'cabin'],
                ];

                foreach ($seatSectionsConfig as $conf) {
                    for ($s = 1; $s <= $conf['count']; $s++) {
                        $seatNumber = $conf['prefix'] . str_pad($s, 2, '0', STR_PAD_LEFT);
                        DB::table('seats')->insert([
                            'floor_id' => $conf['floor_id'],
                            'section_id' => $conf['section_id'],
                            'seat_number' => $seatNumber,
                            'seat_type' => $conf['type'],
                            'has_computer' => ($s % 5 == 0),
                            'near_window' => ($s % 2 == 0),
                            'socket_count' => ($conf['type'] === 'cabin' ? 2 : 1),
                            'zone' => 'Zone ' . chr(65 + ($s % 4)),
                            'status' => 'available',
                            'position_x' => ($s % 6) * 120,
                            'position_y' => floor($s / 6) * 120,
                            'qr_code' => 'QR-ICAP-' . $libId . '-' . $seatNumber . '-' . substr(md5($libId . $seatNumber), 0, 6),
                            'qr_generated_at' => now(),
                            'qr_expires_at' => now()->addYears(2),
                            'is_maintenance' => false,
                            'is_active' => true,
                            'created_at' => now(),
                            'updated_at' => now(),
                        ]);
                    }
                }
            }
        }

        // ---------------------------------------------------------------------
        // 3. ASSIGN 10 PAKISTANI LIBRARIANS (ONE TO EACH LIBRARY)
        // ---------------------------------------------------------------------
        $this->command->info('👨‍💼 Assigning 10 Pakistani Librarians to their respective libraries...');

        foreach ($librariansMap as $idx => $libInfo) {
            $user = User::where('email', $libInfo['email'])->first();
            if (!$user && $idx === 1) {
                // Existing librarian 1 (ID 5)
                $user = User::find(5);
            }

            if ($user) {
                $user->update([
                    'name' => $libInfo['name'],
                    'email' => $libInfo['email'],
                    'role' => 'librarian',
                    'status' => 'approved',
                    'is_active' => true,
                    'phone' => $libInfo['phone'],
                    'profile_picture' => $libInfo['profile_picture'],
                    'library_id' => $libInfo['library_id'],
                ]);
            } else {
                $user = User::create([
                    'name' => $libInfo['name'],
                    'email' => $libInfo['email'],
                    'password' => $defaultPassword,
                    'role' => 'librarian',
                    'status' => 'approved',
                    'is_active' => true,
                    'phone' => $libInfo['phone'],
                    'profile_picture' => $libInfo['profile_picture'],
                    'library_id' => $libInfo['library_id'],
                    'created_by' => $superAdminId,
                ]);
            }

            // Pivot table library_librarian
            DB::table('library_librarian')->updateOrInsert(
                ['user_id' => $user->id, 'library_id' => $libInfo['library_id']],
                [
                    'permissions' => json_encode(['manage_seats', 'view_analytics', 'manage_queue', 'manage_books', 'manage_events']),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }

        // ---------------------------------------------------------------------
        // 4. CONFIGURE PAKISTANI CA STUDENTS
        // ---------------------------------------------------------------------
        $this->command->info('🎓 Configuring Pakistani CA students (PRC, CAF, CFAP)...');

        $studentIds = [];

        // 4a. Update / Ensure the 10 core login student accounts (student1 to student10) with authentic Pakistani identities
        $seedLoginStudents = [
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

        foreach ($seedLoginStudents as $i => $sInfo) {
            $stLoginUser = User::where('email', "student{$i}@smartlib.com")->first();
            if (!$stLoginUser) {
                $stLoginUser = User::find(7 + $i);
            }
            if ($stLoginUser) {
                $stLoginUser->update([
                    'name' => $sInfo['name'],
                    'email' => "student{$i}@smartlib.com",
                    'password' => $defaultPassword,
                    'phone' => $sInfo['phone'],
                    'crn' => $sInfo['crn'],
                    'gender' => $sInfo['gender'],
                    'ca_level' => $sInfo['ca_level'],
                    'profile_picture' => $sInfo['pic'],
                    'role' => 'student',
                    'status' => 'approved',
                    'is_active' => true,
                    'weekly_goal_hours' => rand(15, 28),
                    'monthly_goal_hours' => rand(60, 100),
                    'current_streak' => rand(3, 9),
                    'max_streak' => rand(10, 20),
                    'loyalty_points' => rand(150, 450),
                    'last_checkin_date' => now()->toDateString(),
                    'last_streak_date' => now()->toDateString(),
                ]);
                $studentIds[] = $stLoginUser->id;
            } else {
                $stLoginUser = User::create([
                    'name' => $sInfo['name'],
                    'email' => "student{$i}@smartlib.com",
                    'password' => $defaultPassword,
                    'phone' => $sInfo['phone'],
                    'crn' => $sInfo['crn'],
                    'gender' => $sInfo['gender'],
                    'ca_level' => $sInfo['ca_level'],
                    'profile_picture' => $sInfo['pic'],
                    'role' => 'student',
                    'status' => 'approved',
                    'is_active' => true,
                    'weekly_goal_hours' => rand(15, 28),
                    'monthly_goal_hours' => rand(60, 100),
                    'current_streak' => rand(3, 9),
                    'max_streak' => rand(10, 20),
                    'loyalty_points' => rand(150, 450),
                    'last_checkin_date' => now()->toDateString(),
                    'last_streak_date' => now()->toDateString(),
                ]);
                $studentIds[] = $stLoginUser->id;
            }
        }

        // 4b. Clean up any remaining users with generic name 'Student X'
        $genericStudents = User::where('name', 'LIKE', 'Student %')->orWhere('name', 'LIKE', 'student %')->get();
        $fallbackPakistani = [
            'Danish Taimoor', 'Fawad Khan', 'Humayun Saeed', 'Sheheryar Munawar', 'Feroze Khan',
            'Bilal Abbas', 'Imran Abbas', 'Ahsan Khan', 'Wahaj Ali', 'Farhan Saeed'
        ];
        foreach ($genericStudents as $idx => $gs) {
            $gs->update([
                'name' => $fallbackPakistani[$idx % count($fallbackPakistani)],
                'role' => 'student',
                'status' => 'approved',
                'is_active' => true,
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/' . (20 + $idx) . '.jpg',
            ]);
            $studentIds[] = $gs->id;
        }

        // 4c. Primary Showcase Student: Asif Ali
        $asif = User::where('email', 'student@smartlib.com')->first();
        if ($asif) {
            $asif->update([
                'name' => 'Asif Ali',
                'email' => 'student@smartlib.com',
                'password' => $defaultPassword,
                'role' => 'student',
                'status' => 'approved',
                'is_active' => true,
                'phone' => '+92 300 8472910',
                'crn' => '123456',
                'gender' => 'male',
                'ca_level' => 'CAF',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/32.jpg',
                'weekly_goal_hours' => 25.0,
                'monthly_goal_hours' => 90.0,
                'current_streak' => 9,
                'max_streak' => 21,
                'loyalty_points' => 480,
                'last_checkin_date' => now()->toDateString(),
                'last_streak_date' => now()->toDateString(),
            ]);
        } else {
            $asif = User::create([
                'name' => 'Asif Ali',
                'email' => 'student@smartlib.com',
                'password' => $defaultPassword,
                'role' => 'student',
                'status' => 'approved',
                'is_active' => true,
                'phone' => '+92 300 8472910',
                'crn' => '123456',
                'gender' => 'male',
                'ca_level' => 'CAF',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/32.jpg',
                'weekly_goal_hours' => 25.0,
                'monthly_goal_hours' => 90.0,
                'current_streak' => 9,
                'max_streak' => 21,
                'loyalty_points' => 480,
                'last_checkin_date' => now()->toDateString(),
                'last_streak_date' => now()->toDateString(),
            ]);
        }
        $studentIds[] = $asif->id;

        // 4d. Additional Pakistani CA Students (Mixed Boys & Girls across PRC, CAF, CFAP)
        $studentsList = [
            [
                'name' => 'Fatima Zahra',
                'email' => 'fatima.zahra@gmail.com',
                'phone' => '+92 333 5566778',
                'crn' => 'CRN-142905',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/1.jpg',
                'streak' => 4,
                'points' => 210,
            ],
            [
                'name' => 'Zainab Noor',
                'email' => 'zainab.noor@gmail.com',
                'phone' => '+92 334 9900112',
                'crn' => 'CRN-146112',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/2.jpg',
                'streak' => 3,
                'points' => 150,
            ],
            [
                'name' => 'Maryam Javed',
                'email' => 'maryam.javed@gmail.com',
                'phone' => '+92 346 4455667',
                'crn' => 'CRN-145028',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/3.jpg',
                'streak' => 2,
                'points' => 120,
            ],
            [
                'name' => 'Nimra Akram',
                'email' => 'nimra.akram@gmail.com',
                'phone' => '+92 324 8899001',
                'crn' => 'CRN-147321',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/4.jpg',
                'streak' => 4,
                'points' => 180,
            ],
            [
                'name' => 'Anum Fatima',
                'email' => 'anum.fatima@gmail.com',
                'phone' => '+92 301 2345671',
                'crn' => 'CRN-143890',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/5.jpg',
                'streak' => 5,
                'points' => 240,
            ],
            [
                'name' => 'Laiba Noor',
                'email' => 'laiba.noor@gmail.com',
                'phone' => '+92 312 3456782',
                'crn' => 'CRN-148102',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/6.jpg',
                'streak' => 3,
                'points' => 170,
            ],
            [
                'name' => 'Dua Malik',
                'email' => 'dua.malik@gmail.com',
                'phone' => '+92 322 4567893',
                'crn' => 'CRN-149204',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/7.jpg',
                'streak' => 6,
                'points' => 290,
            ],
            [
                'name' => 'Mehak Gul',
                'email' => 'mehak.gul@gmail.com',
                'phone' => '+92 335 5678904',
                'crn' => 'CRN-144315',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/8.jpg',
                'streak' => 4,
                'points' => 195,
            ],
            [
                'name' => 'Kinza Hashmi',
                'email' => 'kinza.hashmi@gmail.com',
                'phone' => '+92 341 6789015',
                'crn' => 'CRN-145627',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/9.jpg',
                'streak' => 5,
                'points' => 260,
            ],
            [
                'name' => 'Alishba Imran',
                'email' => 'alishba.imran@gmail.com',
                'phone' => '+92 300 7890126',
                'crn' => 'CRN-146738',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/10.jpg',
                'streak' => 2,
                'points' => 130,
            ],
            [
                'name' => 'Rimsha Javed',
                'email' => 'rimsha.javed@gmail.com',
                'phone' => '+92 321 8901237',
                'crn' => 'CRN-147849',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/11.jpg',
                'streak' => 3,
                'points' => 160,
            ],
            [
                'name' => 'Bushra Ansari',
                'email' => 'bushra.ansari@gmail.com',
                'phone' => '+92 333 9012348',
                'crn' => 'CRN-148950',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/12.jpg',
                'streak' => 4,
                'points' => 210,
            ],
            [
                'name' => 'Javeria Abbasi',
                'email' => 'javeria.abbasi@gmail.com',
                'phone' => '+92 345 0123459',
                'crn' => 'CRN-141261',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/13.jpg',
                'streak' => 5,
                'points' => 245,
            ],
            [
                'name' => 'Sidra Batool',
                'email' => 'sidra.batool@gmail.com',
                'phone' => '+92 302 1234560',
                'crn' => 'CRN-142372',
                'ca_level' => 'PRC',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/14.jpg',
                'streak' => 3,
                'points' => 180,
            ],
            [
                'name' => 'Ayesha Siddiqui',
                'email' => 'ayesha.siddiqui@gmail.com',
                'phone' => '+92 345 7788990',
                'crn' => 'CRN-135892',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/15.jpg',
                'streak' => 9,
                'points' => 450,
            ],
            [
                'name' => 'Hira Mehmood',
                'email' => 'hira.mehmood@gmail.com',
                'phone' => '+92 322 2233445',
                'crn' => 'CRN-137452',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/16.jpg',
                'streak' => 7,
                'points' => 390,
            ],
            [
                'name' => 'Mahnoor Shah',
                'email' => 'mahnoor.shah@gmail.com',
                'phone' => '+92 335 6677889',
                'crn' => 'CRN-134591',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/17.jpg',
                'streak' => 8,
                'points' => 420,
            ],
            [
                'name' => 'Tayyaba Batool',
                'email' => 'tayyaba.batool@gmail.com',
                'phone' => '+92 347 5566778',
                'crn' => 'CRN-135402',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/18.jpg',
                'streak' => 6,
                'points' => 330,
            ],
            [
                'name' => 'Amna Khalid',
                'email' => 'amna.khalid@gmail.com',
                'phone' => '+92 303 2345671',
                'crn' => 'CRN-136124',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/19.jpg',
                'streak' => 7,
                'points' => 380,
            ],
            [
                'name' => 'Sana Mir',
                'email' => 'sana.mir@gmail.com',
                'phone' => '+92 314 3456782',
                'crn' => 'CRN-137235',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/20.jpg',
                'streak' => 10,
                'points' => 520,
            ],
            [
                'name' => 'Hina Rabbani',
                'email' => 'hina.rabbani@gmail.com',
                'phone' => '+92 323 4567893',
                'crn' => 'CRN-138346',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/21.jpg',
                'streak' => 8,
                'points' => 440,
            ],
            [
                'name' => 'Faryal Makhdoom',
                'email' => 'faryal.makhdoom@gmail.com',
                'phone' => '+92 336 5678904',
                'crn' => 'CRN-139457',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/22.jpg',
                'streak' => 6,
                'points' => 350,
            ],
            [
                'name' => 'Saman Shahid',
                'email' => 'saman.shahid@gmail.com',
                'phone' => '+92 342 6789015',
                'crn' => 'CRN-131568',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/23.jpg',
                'streak' => 9,
                'points' => 470,
            ],
            [
                'name' => 'Rabia Basri',
                'email' => 'rabia.basri@gmail.com',
                'phone' => '+92 301 7890126',
                'crn' => 'CRN-132679',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/24.jpg',
                'streak' => 7,
                'points' => 400,
            ],
            [
                'name' => 'Iqra Aziz',
                'email' => 'iqra.aziz@gmail.com',
                'phone' => '+92 322 8901237',
                'crn' => 'CRN-133780',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/25.jpg',
                'streak' => 8,
                'points' => 430,
            ],
            [
                'name' => 'Sadia Imam',
                'email' => 'sadia.imam@gmail.com',
                'phone' => '+92 334 9012348',
                'crn' => 'CRN-134891',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/26.jpg',
                'streak' => 5,
                'points' => 310,
            ],
            [
                'name' => 'Nida Dar',
                'email' => 'nida.dar@gmail.com',
                'phone' => '+92 346 0123459',
                'crn' => 'CRN-135902',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/27.jpg',
                'streak' => 11,
                'points' => 560,
            ],
            [
                'name' => 'Bismah Maroof',
                'email' => 'bismah.maroof@gmail.com',
                'phone' => '+92 303 1234560',
                'crn' => 'CRN-136013',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/28.jpg',
                'streak' => 9,
                'points' => 480,
            ],
            [
                'name' => 'Syeda Nain Abidi',
                'email' => 'nain.abidi@gmail.com',
                'phone' => '+92 315 2345671',
                'crn' => 'CRN-137124',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/29.jpg',
                'streak' => 6,
                'points' => 360,
            ],
            [
                'name' => 'Natasha Baig',
                'email' => 'natasha.baig@gmail.com',
                'phone' => '+92 324 3456782',
                'crn' => 'CRN-138235',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/30.jpg',
                'streak' => 7,
                'points' => 390,
            ],
            [
                'name' => 'Momina Mustehsan',
                'email' => 'momina.mustehsan@gmail.com',
                'phone' => '+92 337 4567893',
                'crn' => 'CRN-139346',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/31.jpg',
                'streak' => 8,
                'points' => 440,
            ],
            [
                'name' => 'Aima Baig',
                'email' => 'aima.baig@gmail.com',
                'phone' => '+92 343 5678904',
                'crn' => 'CRN-131457',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/32.jpg',
                'streak' => 6,
                'points' => 340,
            ],
            [
                'name' => 'Hadiqa Kiani',
                'email' => 'hadiqa.kiani@gmail.com',
                'phone' => '+92 302 6789015',
                'crn' => 'CRN-132568',
                'ca_level' => 'CAF',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/33.jpg',
                'streak' => 9,
                'points' => 460,
            ],
            [
                'name' => 'Rabia Tariq',
                'email' => 'rabia.tariq@gmail.com',
                'phone' => '+92 336 3344556',
                'crn' => 'CRN-117293',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/34.jpg',
                'streak' => 11,
                'points' => 530,
            ],
            [
                'name' => 'Maryam Nawaz',
                'email' => 'maryam.nawaz@gmail.com',
                'phone' => '+92 323 7890126',
                'crn' => 'CRN-118404',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/35.jpg',
                'streak' => 15,
                'points' => 710,
            ],
            [
                'name' => 'Shazia Marri',
                'email' => 'shazia.marri@gmail.com',
                'phone' => '+92 335 8901237',
                'crn' => 'CRN-119515',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/36.jpg',
                'streak' => 13,
                'points' => 630,
            ],
            [
                'name' => 'Shireen Mazari',
                'email' => 'shireen.mazari@gmail.com',
                'phone' => '+92 347 9012348',
                'crn' => 'CRN-111626',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/37.jpg',
                'streak' => 14,
                'points' => 680,
            ],
            [
                'name' => 'Sherry Rehman',
                'email' => 'sherry.rehman@gmail.com',
                'phone' => '+92 304 0123459',
                'crn' => 'CRN-112737',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/38.jpg',
                'streak' => 16,
                'points' => 750,
            ],
            [
                'name' => 'Maleeha Lodhi',
                'email' => 'maleeha.lodhi@gmail.com',
                'phone' => '+92 316 1234560',
                'crn' => 'CRN-113848',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/39.jpg',
                'streak' => 18,
                'points' => 820,
            ],
            [
                'name' => 'Fehmida Mirza',
                'email' => 'fehmida.mirza@gmail.com',
                'phone' => '+92 325 2345671',
                'crn' => 'CRN-114959',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/40.jpg',
                'streak' => 12,
                'points' => 590,
            ],
            [
                'name' => 'Kashmala Tariq',
                'email' => 'kashmala.tariq@gmail.com',
                'phone' => '+92 338 3456782',
                'crn' => 'CRN-115060',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/41.jpg',
                'streak' => 13,
                'points' => 640,
            ],
            [
                'name' => 'Anusha Rahman',
                'email' => 'anusha.rahman@gmail.com',
                'phone' => '+92 344 4567893',
                'crn' => 'CRN-116171',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/42.jpg',
                'streak' => 14,
                'points' => 670,
            ],
            [
                'name' => 'Marvi Memon',
                'email' => 'marvi.memon@gmail.com',
                'phone' => '+92 303 5678904',
                'crn' => 'CRN-117282',
                'ca_level' => 'Final',
                'gender' => 'female',
                'profile_picture' => 'https://randomuser.me/api/portraits/women/43.jpg',
                'streak' => 15,
                'points' => 710,
            ],
            [
                'name' => 'Haris Rauf',
                'email' => 'haris.rauf@gmail.com',
                'phone' => '+92 313 7788990',
                'crn' => 'CRN-148210',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/1.jpg',
                'streak' => 5,
                'points' => 260,
            ],
            [
                'name' => 'Farooq Azam',
                'email' => 'farooq.azam@gmail.com',
                'phone' => '+92 344 8899001',
                'crn' => 'CRN-144890',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/2.jpg',
                'streak' => 3,
                'points' => 170,
            ],
            [
                'name' => 'Taha Siddiqui',
                'email' => 'taha.siddiqui@gmail.com',
                'phone' => '+92 301 3456782',
                'crn' => 'CRN-145901',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/3.jpg',
                'streak' => 4,
                'points' => 210,
            ],
            [
                'name' => 'Arham Shakeel',
                'email' => 'arham.shakeel@gmail.com',
                'phone' => '+92 312 4567893',
                'crn' => 'CRN-146012',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/4.jpg',
                'streak' => 5,
                'points' => 250,
            ],
            [
                'name' => 'Shehroz Sabzwari',
                'email' => 'shehroz.sabzwari@gmail.com',
                'phone' => '+92 323 5678904',
                'crn' => 'CRN-147123',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/5.jpg',
                'streak' => 3,
                'points' => 180,
            ],
            [
                'name' => 'Daniyal Zafar',
                'email' => 'daniyal.zafar@gmail.com',
                'phone' => '+92 334 6789015',
                'crn' => 'CRN-148234',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/6.jpg',
                'streak' => 4,
                'points' => 220,
            ],
            [
                'name' => 'Moiz Ur Rehman',
                'email' => 'moiz.rehman@gmail.com',
                'phone' => '+92 345 7890126',
                'crn' => 'CRN-149345',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/7.jpg',
                'streak' => 6,
                'points' => 290,
            ],
            [
                'name' => 'Rohail Hyatt',
                'email' => 'rohail.hyatt@gmail.com',
                'phone' => '+92 302 8901237',
                'crn' => 'CRN-141456',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/8.jpg',
                'streak' => 4,
                'points' => 205,
            ],
            [
                'name' => 'Ali Zafar',
                'email' => 'ali.zafar@gmail.com',
                'phone' => '+92 313 9012348',
                'crn' => 'CRN-142567',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/9.jpg',
                'streak' => 5,
                'points' => 270,
            ],
            [
                'name' => 'Bilal Khan',
                'email' => 'bilal.khan@gmail.com',
                'phone' => '+92 324 0123459',
                'crn' => 'CRN-143678',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/10.jpg',
                'streak' => 3,
                'points' => 160,
            ],
            [
                'name' => 'Asim Azhar',
                'email' => 'asim.azhar@gmail.com',
                'phone' => '+92 335 1234560',
                'crn' => 'CRN-144789',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/11.jpg',
                'streak' => 5,
                'points' => 240,
            ],
            [
                'name' => 'Shehzad Roy',
                'email' => 'shehzad.roy@gmail.com',
                'phone' => '+92 346 2345671',
                'crn' => 'CRN-145890',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/12.jpg',
                'streak' => 4,
                'points' => 215,
            ],
            [
                'name' => 'Atif Aslam',
                'email' => 'atif.aslam@gmail.com',
                'phone' => '+92 303 3456782',
                'crn' => 'CRN-146901',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/13.jpg',
                'streak' => 6,
                'points' => 310,
            ],
            [
                'name' => 'Fawad Khan',
                'email' => 'fawad.khan@gmail.com',
                'phone' => '+92 314 4567893',
                'crn' => 'CRN-147012',
                'ca_level' => 'PRC',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/14.jpg',
                'streak' => 5,
                'points' => 280,
            ],
            [
                'name' => 'Muhammad Hamza Tariq',
                'email' => 'hamza.tariq@gmail.com',
                'phone' => '+92 321 4455667',
                'crn' => 'CRN-138401',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/15.jpg',
                'streak' => 6,
                'points' => 320,
            ],
            [
                'name' => 'Usman Ghani',
                'email' => 'usman.ghani@gmail.com',
                'phone' => '+92 302 8899001',
                'crn' => 'CRN-139820',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/16.jpg',
                'streak' => 5,
                'points' => 280,
            ],
            [
                'name' => 'Abdullah Jan',
                'email' => 'abdullah.jan@gmail.com',
                'phone' => '+92 331 3344556',
                'crn' => 'CRN-136901',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/17.jpg',
                'streak' => 6,
                'points' => 310,
            ],
            [
                'name' => 'Waleed Akhtar',
                'email' => 'waleed.akhtar@gmail.com',
                'phone' => '+92 303 1122334',
                'crn' => 'CRN-133912',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/18.jpg',
                'streak' => 7,
                'points' => 370,
            ],
            [
                'name' => 'Zohaib Hassan',
                'email' => 'zohaib.hassan@gmail.com',
                'phone' => '+92 320 2233445',
                'crn' => 'CRN-139104',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/19.jpg',
                'streak' => 5,
                'points' => 290,
            ],
            [
                'name' => 'Shahzaib Khan',
                'email' => 'shahzaib.khan@gmail.com',
                'phone' => '+92 338 8899001',
                'crn' => 'CRN-138760',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/20.jpg',
                'streak' => 7,
                'points' => 360,
            ],
            [
                'name' => 'Fahad Mustafa',
                'email' => 'fahad.mustafa@gmail.com',
                'phone' => '+92 325 5678904',
                'crn' => 'CRN-139871',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/21.jpg',
                'streak' => 8,
                'points' => 410,
            ],
            [
                'name' => 'Adeel Chaudhry',
                'email' => 'adeel.chaudhry@gmail.com',
                'phone' => '+92 336 6789015',
                'crn' => 'CRN-131982',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/22.jpg',
                'streak' => 6,
                'points' => 340,
            ],
            [
                'name' => 'Farhan Saeed',
                'email' => 'farhan.saeed@gmail.com',
                'phone' => '+92 347 7890126',
                'crn' => 'CRN-132093',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/23.jpg',
                'streak' => 9,
                'points' => 460,
            ],
            [
                'name' => 'Asad Umar',
                'email' => 'asad.umar@gmail.com',
                'phone' => '+92 304 8901237',
                'crn' => 'CRN-133104',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/24.jpg',
                'streak' => 8,
                'points' => 430,
            ],
            [
                'name' => 'Nabeel Zafar',
                'email' => 'nabeel.zafar@gmail.com',
                'phone' => '+92 315 9012348',
                'crn' => 'CRN-134215',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/25.jpg',
                'streak' => 7,
                'points' => 390,
            ],
            [
                'name' => 'Hamza Ali Abbasi',
                'email' => 'hamza.abbasi@gmail.com',
                'phone' => '+92 326 0123459',
                'crn' => 'CRN-135326',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/26.jpg',
                'streak' => 10,
                'points' => 510,
            ],
            [
                'name' => 'Ahsan Khan',
                'email' => 'ahsan.khan@gmail.com',
                'phone' => '+92 337 1234560',
                'crn' => 'CRN-136437',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/27.jpg',
                'streak' => 8,
                'points' => 440,
            ],
            [
                'name' => 'Mikaal Zulfiqar',
                'email' => 'mikaal.zulfiqar@gmail.com',
                'phone' => '+92 348 2345671',
                'crn' => 'CRN-137548',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/28.jpg',
                'streak' => 9,
                'points' => 470,
            ],
            [
                'name' => 'Osman Khalid Butt',
                'email' => 'osman.butt@gmail.com',
                'phone' => '+92 305 3456782',
                'crn' => 'CRN-138659',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/29.jpg',
                'streak' => 7,
                'points' => 380,
            ],
            [
                'name' => 'Bilal Abbas Khan',
                'email' => 'bilal.abbas@gmail.com',
                'phone' => '+92 316 4567893',
                'crn' => 'CRN-139760',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/30.jpg',
                'streak' => 11,
                'points' => 540,
            ],
            [
                'name' => 'Feroze Khan',
                'email' => 'feroze.khan@gmail.com',
                'phone' => '+92 327 5678904',
                'crn' => 'CRN-131871',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/31.jpg',
                'streak' => 8,
                'points' => 420,
            ],
            [
                'name' => 'Imran Abbas',
                'email' => 'imran.abbas@gmail.com',
                'phone' => '+92 338 6789015',
                'crn' => 'CRN-132982',
                'ca_level' => 'CAF',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/33.jpg',
                'streak' => 10,
                'points' => 500,
            ],
            [
                'name' => 'Bilal Ahmed Sheikh',
                'email' => 'bilal.sheikh@gmail.com',
                'phone' => '+92 301 6677889',
                'crn' => 'CRN-119284',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/34.jpg',
                'streak' => 14,
                'points' => 640,
            ],
            [
                'name' => 'Saad Ur Rehman',
                'email' => 'saad.rehman@gmail.com',
                'phone' => '+92 312 1122334',
                'crn' => 'CRN-114529',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/35.jpg',
                'streak' => 18,
                'points' => 780,
            ],
            [
                'name' => 'Omer Farooq',
                'email' => 'omer.farooq@gmail.com',
                'phone' => '+92 300 5566778',
                'crn' => 'CRN-118432',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/36.jpg',
                'streak' => 12,
                'points' => 590,
            ],
            [
                'name' => 'Danyal Qureshi',
                'email' => 'danyal.qureshi@gmail.com',
                'phone' => '+92 341 9900112',
                'crn' => 'CRN-115782',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/37.jpg',
                'streak' => 15,
                'points' => 690,
            ],
            [
                'name' => 'Khurram Shehzad',
                'email' => 'khurram.shehzad@gmail.com',
                'phone' => '+92 304 4455667',
                'crn' => 'CRN-116480',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/38.jpg',
                'streak' => 13,
                'points' => 610,
            ],
            [
                'name' => 'Hamza Murtaza',
                'email' => 'hamza.murtaza@gmail.com',
                'phone' => '+92 339 9900112',
                'crn' => 'CRN-119560',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/39.jpg',
                'streak' => 16,
                'points' => 730,
            ],
            [
                'name' => 'Wasim Akram',
                'email' => 'wasim.akram@gmail.com',
                'phone' => '+92 300 1112233',
                'crn' => 'CRN-111234',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/40.jpg',
                'streak' => 17,
                'points' => 790,
            ],
            [
                'name' => 'Waqar Younis',
                'email' => 'waqar.younis@gmail.com',
                'phone' => '+92 300 2223344',
                'crn' => 'CRN-112345',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/41.jpg',
                'streak' => 15,
                'points' => 720,
            ],
            [
                'name' => 'Shoaib Akhtar',
                'email' => 'shoaib.akhtar@gmail.com',
                'phone' => '+92 300 3334455',
                'crn' => 'CRN-113456',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/42.jpg',
                'streak' => 19,
                'points' => 840,
            ],
            [
                'name' => 'Shahid Afridi',
                'email' => 'shahid.afridi@gmail.com',
                'phone' => '+92 300 4445566',
                'crn' => 'CRN-114567',
                'ca_level' => 'Final',
                'gender' => 'male',
                'profile_picture' => 'https://randomuser.me/api/portraits/men/16.jpg',
                'streak' => 14,
                'points' => 670,
            ],
        ];

        foreach ($studentsList as $st) {
            $existingSt = User::where('email', $st['email'])->first();
            if ($existingSt) {
                $existingSt->update([
                    'name' => $st['name'],
                    'phone' => $st['phone'],
                    'crn' => $st['crn'],
                    'ca_level' => $st['ca_level'],
                    'gender' => $st['gender'],
                    'profile_picture' => $st['profile_picture'],
                    'role' => 'student',
                    'status' => 'approved',
                    'is_active' => true,
                    'current_streak' => $st['streak'],
                    'max_streak' => $st['streak'] + rand(3, 10),
                    'loyalty_points' => $st['points'],
                    'weekly_goal_hours' => rand(15, 30),
                    'monthly_goal_hours' => rand(60, 110),
                    'last_checkin_date' => now()->toDateString(),
                    'last_streak_date' => now()->toDateString(),
                ]);
                if (!in_array($existingSt->id, $studentIds)) {
                    $studentIds[] = $existingSt->id;
                }
            } else {
                $newSt = User::create([
                    'name' => $st['name'],
                    'email' => $st['email'],
                    'password' => $defaultPassword,
                    'phone' => $st['phone'],
                    'crn' => $st['crn'],
                    'ca_level' => $st['ca_level'],
                    'gender' => $st['gender'],
                    'profile_picture' => $st['profile_picture'],
                    'role' => 'student',
                    'status' => 'approved',
                    'is_active' => true,
                    'current_streak' => $st['streak'],
                    'max_streak' => $st['streak'] + rand(3, 10),
                    'loyalty_points' => $st['points'],
                    'weekly_goal_hours' => rand(15, 30),
                    'monthly_goal_hours' => rand(60, 110),
                    'last_checkin_date' => now()->toDateString(),
                    'last_streak_date' => now()->toDateString(),
                    'created_by' => $superAdminId,
                ]);
                if (!in_array($newSt->id, $studentIds)) {
                    $studentIds[] = $newSt->id;
                }
            }
        }

        // ---------------------------------------------------------------------
        // 5. SUBSCRIPTION PLANS & USER SUBSCRIPTIONS (For Revenue Analytics)
        // ---------------------------------------------------------------------
        $this->command->info('💳 Setting up ICAP Subscription Plans & Student Subscriptions...');

        $plansData = [
            [
                'name' => 'ICAP Student Free Trial',
                'description' => '7-day complimentary full access to all ICAP regional libraries and digital portal.',
                'price' => 0.00,
                'duration_days' => 7,
                'duration_type' => 'days',
                'duration_value' => 7,
                'is_active' => true,
            ],
            [
                'name' => 'ICAP Standard Monthly',
                'description' => 'Full access to designated home library, quiet zones, and book lending facility.',
                'price' => 1500.00,
                'duration_days' => 30,
                'duration_type' => 'monthly',
                'duration_value' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'ICAP Professional CAF/CFAP',
                'description' => 'Premium nationwide access to all 10 ICAP libraries, priority cabin reservations, and digital past papers.',
                'price' => 2500.00,
                'duration_days' => 30,
                'duration_type' => 'monthly',
                'duration_value' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'ICAP Annual Fellowship Pass',
                'description' => 'Annual unlimited pass with reserved personal cubicle, locker, and 24/7 exam-week access.',
                'price' => 15000.00,
                'duration_days' => 365,
                'duration_type' => 'yearly',
                'duration_value' => 1,
                'is_active' => true,
            ],
        ];

        $planIds = [];
        foreach ($plansData as $pd) {
            $plan = SubscriptionPlan::where('name', $pd['name'])->first();
            if ($plan) {
                $plan->update($pd);
                $planIds[] = $plan->id;
            } else {
                $newPlan = SubscriptionPlan::create($pd);
                $planIds[] = $newPlan->id;
            }
        }

        // Assign subscription to Asif Ali
        DB::table('user_subscriptions')->updateOrInsert(
            ['user_id' => $asif->id, 'status' => 'active'],
            [
                'subscription_plan_id' => $planIds[2] ?? 2, // ICAP Professional CAF/CFAP
                'started_at' => now()->subDays(5),
                'expires_at' => now()->addDays(25),
                'status' => 'active',
                'auto_renew' => true,
                'amount_paid' => 2500.00,
                'payment_method' => 'JazzCash / Bank Transfer',
                'transaction_id' => 'TXN-ICAP-' . rand(100000, 999999),
                'created_at' => now()->subDays(5),
                'updated_at' => now(),
            ]
        );

        // Assign subscriptions to other students (creating active + past subscriptions for rich revenue charts)
        foreach ($studentIds as $idx => $sId) {
            if ($sId === $asif->id) continue;
            
            $planChoice = ($idx % 3 === 0) ? ($planIds[3] ?? 4) : (($idx % 2 === 0) ? ($planIds[2] ?? 3) : ($planIds[1] ?? 2));
            $amt = ($planChoice === ($planIds[3] ?? 4)) ? 15000.00 : (($planChoice === ($planIds[2] ?? 3)) ? 2500.00 : 1500.00);

            // Active subscription
            DB::table('user_subscriptions')->updateOrInsert(
                ['user_id' => $sId, 'status' => 'active'],
                [
                    'subscription_plan_id' => $planChoice,
                    'started_at' => now()->subDays(rand(2, 20)),
                    'expires_at' => now()->addDays(rand(10, 45)),
                    'status' => 'active',
                    'auto_renew' => true,
                    'amount_paid' => $amt,
                    'payment_method' => ($idx % 2 == 0) ? 'EasyPaisa' : 'Nayapay / Raast',
                    'transaction_id' => 'TXN-ICAP-' . rand(100000, 999999),
                    'created_at' => now()->subDays(rand(2, 20)),
                    'updated_at' => now(),
                ]
            );

            // Previous month subscription (for revenue trends)
            if ($idx % 2 === 0) {
                DB::table('user_subscriptions')->insert([
                    'user_id' => $sId,
                    'subscription_plan_id' => $planChoice,
                    'started_at' => now()->subDays(rand(35, 60)),
                    'expires_at' => now()->subDays(rand(5, 10)),
                    'status' => 'expired',
                    'auto_renew' => false,
                    'amount_paid' => $amt,
                    'payment_method' => 'Raast / Bank Alfalah',
                    'transaction_id' => 'TXN-ICAP-OLD-' . rand(100000, 999999),
                    'created_at' => now()->subDays(rand(35, 60)),
                    'updated_at' => now()->subDays(5),
                ]);
            }
        }

        // ---------------------------------------------------------------------
        // 6. 35+ ICAP TEXTBOOKS, BARE ACTS & STANDARDS
        // ---------------------------------------------------------------------
        $this->command->info('📚 Seeding 35+ Authentic ICAP Chartered Accountancy Books...');

        $booksCatalog = [
            // PRC Stage
            [
                'title' => 'ICAP Study Text: Introduction to Accounting (PRC-4)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-104-1',
                'type' => 'Physical',
                'category' => 'Accounting & Reporting',
                'description' => 'Official ICAP study pack for PRC-4 covering fundamentals of double-entry, trial balance, ledger accounts, and basic financial statements.',
                'copies_total' => 8,
                'copies_available' => 6,
                'pages' => 450,
                'edition' => '2025/2026 Edition',
                'rating' => 4.88,
            ],
            [
                'title' => 'ICAP Study Text: Quantitative Methods (PRC-2)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-102-7',
                'type' => 'Physical',
                'category' => 'Quantitative Techniques',
                'description' => 'Comprehensive textbook for business mathematics, calculus, financial mathematics, and descriptive statistics.',
                'copies_total' => 6,
                'copies_available' => 5,
                'pages' => 520,
                'edition' => '2025/2026 Edition',
                'rating' => 4.75,
            ],
            [
                'title' => 'ICAP Study Text: Principles of Economics (PRC-3)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-103-4',
                'type' => 'Physical',
                'category' => 'Economics & Business',
                'description' => 'Detailed coverage of microeconomics and macroeconomics with specific reference to Pakistan’s economic framework.',
                'copies_total' => 5,
                'copies_available' => 4,
                'pages' => 380,
                'edition' => '2025/2026 Edition',
                'rating' => 4.70,
            ],
            [
                'title' => 'ICAP Study Text: Business Writing & Comprehension Skills (PRC-1)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-101-0',
                'type' => 'Digital',
                'category' => 'Communication & Management',
                'description' => 'Essential communication, report writing, professional correspondence, and comprehension guidelines.',
                'copies_total' => 20,
                'copies_available' => 20,
                'pages' => 320,
                'edition' => '2025/2026 Edition',
                'rating' => 4.80,
            ],
            [
                'title' => 'ICAP Study Text: Fundamentals of Law (PRC-5)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-105-8',
                'type' => 'Physical',
                'category' => 'Corporate & Business Law',
                'description' => 'Introduction to the legal system of Pakistan, Contract Act 1872, and foundational legal concepts.',
                'copies_total' => 7,
                'copies_available' => 6,
                'pages' => 310,
                'edition' => '2025/2026 Edition',
                'rating' => 4.72,
            ],

            // CAF Stage
            [
                'title' => 'ICAP Study Text: Financial Accounting & Reporting I (FAR-1 / CAF-1)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-201-7',
                'type' => 'Physical',
                'category' => 'Accounting & Reporting',
                'description' => 'In-depth application of IAS 16, IAS 20, IAS 23, IAS 36, IAS 40, accounting for non-profit organizations, and preparation of financial statements.',
                'copies_total' => 12,
                'copies_available' => 8,
                'pages' => 640,
                'edition' => '2025/2026 Edition',
                'rating' => 4.95,
            ],
            [
                'title' => 'ICAP Study Text: Tax Practices (CAF-2)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-202-4',
                'type' => 'Physical',
                'category' => 'Taxation & Fiscal Laws',
                'description' => 'Detailed breakdown of the Income Tax Ordinance 2001 and Sales Tax Act 1990 incorporating latest Finance Act amendments.',
                'copies_total' => 10,
                'copies_available' => 5,
                'pages' => 590,
                'edition' => 'Updated 2026 Edition',
                'rating' => 4.90,
            ],
            [
                'title' => 'ICAP Study Text: Cost and Management Accounting (CAF-3)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-203-1',
                'type' => 'Physical',
                'category' => 'Cost & Management Accounting',
                'description' => 'Cost ascertainment, cost classification, standard costing, variance analysis, marginal costing, and budgeting techniques.',
                'copies_total' => 9,
                'copies_available' => 6,
                'pages' => 580,
                'edition' => '2025/2026 Edition',
                'rating' => 4.86,
            ],
            [
                'title' => 'ICAP Study Text: Business Law (CAF-4)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-204-8',
                'type' => 'Physical',
                'category' => 'Corporate & Business Law',
                'description' => 'Contract Act 1872, Partnership Act 1932, Negotiable Instruments Act 1881, and Competition Act.',
                'copies_total' => 8,
                'copies_available' => 6,
                'pages' => 420,
                'edition' => '2025/2026 Edition',
                'rating' => 4.82,
            ],
            [
                'title' => 'ICAP Study Text: Financial Accounting & Reporting II (FAR-2 / CAF-5)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-205-5',
                'type' => 'Physical',
                'category' => 'Accounting & Reporting',
                'description' => 'Advanced IFRS including IFRS 15 Revenue, IFRS 16 Leases, IAS 12 Income Taxes, IAS 37, and consolidated financial statements.',
                'copies_total' => 10,
                'copies_available' => 7,
                'pages' => 680,
                'edition' => '2025/2026 Edition',
                'rating' => 4.96,
            ],
            [
                'title' => 'ICAP Study Text: Managerial and Financial Analysis (MFA / CAF-6)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-206-2',
                'type' => 'Physical',
                'category' => 'Financial Analysis & Strategy',
                'description' => 'Financial ratios, working capital management, investment appraisal (NPV, IRR), weighted average cost of capital (WACC), and business analysis.',
                'copies_total' => 8,
                'copies_available' => 5,
                'pages' => 510,
                'edition' => '2025/2026 Edition',
                'rating' => 4.89,
            ],
            [
                'title' => 'ICAP Study Text: Company Law (CAF-7)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-207-9',
                'type' => 'Physical',
                'category' => 'Corporate & Business Law',
                'description' => 'Companies Act 2017 in detail: incorporation, share capital, meetings, directors, winding up, and SECP regulations.',
                'copies_total' => 9,
                'copies_available' => 6,
                'pages' => 490,
                'edition' => '2025/2026 Edition',
                'rating' => 4.91,
            ],
            [
                'title' => 'ICAP Study Text: Audit and Assurance (CAF-8)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-208-6',
                'type' => 'Physical',
                'category' => 'Audit & Assurance',
                'description' => 'Audit concepts, risk assessment, internal controls, audit evidence, substantive testing, and independent auditor’s reports under ISAs.',
                'copies_total' => 11,
                'copies_available' => 7,
                'pages' => 610,
                'edition' => '2025/2026 Edition',
                'rating' => 4.93,
            ],

            // CFAP / Final Stage
            [
                'title' => 'CFAP-1: Advanced Accounting & Financial Reporting Study Pack',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-301-4',
                'type' => 'Physical',
                'category' => 'Accounting & Reporting',
                'description' => 'Complex consolidations, business combinations (IFRS 3), financial instruments (IFRS 9), employee benefits (IAS 19), and specialized accounting.',
                'copies_total' => 7,
                'copies_available' => 5,
                'pages' => 820,
                'edition' => '2025/2026 Edition',
                'rating' => 4.98,
            ],
            [
                'title' => 'CFAP-2: Advanced Corporate Laws & Practices Manual',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-302-1',
                'type' => 'Physical',
                'category' => 'Corporate & Business Law',
                'description' => 'Companies Act 2017, Securities Act 2015, Listed Companies (Code of Corporate Governance) Regulations, and Anti-Money Laundering Act.',
                'copies_total' => 6,
                'copies_available' => 4,
                'pages' => 650,
                'edition' => '2025/2026 Edition',
                'rating' => 4.92,
            ],
            [
                'title' => 'CFAP-3: Strategy and Performance Measurement',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-303-8',
                'type' => 'Digital',
                'category' => 'Financial Analysis & Strategy',
                'description' => 'Strategic position, strategic choices, risk management, performance measurement, balanced scorecard, and business benchmarking.',
                'copies_total' => 25,
                'copies_available' => 25,
                'pages' => 540,
                'edition' => '2025/2026 Edition',
                'rating' => 4.87,
            ],
            [
                'title' => 'CFAP-4: Business Finance Decisions',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-304-5',
                'type' => 'Physical',
                'category' => 'Financial Analysis & Strategy',
                'description' => 'Mergers and acquisitions, business valuation, advanced corporate financing, dividend policies, and financial risk hedging (derivatives).',
                'copies_total' => 6,
                'copies_available' => 4,
                'pages' => 690,
                'edition' => '2025/2026 Edition',
                'rating' => 4.94,
            ],
            [
                'title' => 'CFAP-5: Tax Planning and Practices Manual',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-305-2',
                'type' => 'Physical',
                'category' => 'Taxation & Fiscal Laws',
                'description' => 'Advanced taxation, corporate tax planning, international taxation, transfer pricing, sales tax on services, and tax litigation in Pakistan.',
                'copies_total' => 8,
                'copies_available' => 5,
                'pages' => 740,
                'edition' => 'Updated 2026 Edition',
                'rating' => 4.97,
            ],
            [
                'title' => 'CFAP-6: Audit, Assurance & Related Services Compendium',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-306-9',
                'type' => 'Physical',
                'category' => 'Audit & Assurance',
                'description' => 'Advanced auditing standards, forensic audit, fraud investigations, quality control procedures, and reporting on prospective financial information.',
                'copies_total' => 7,
                'copies_available' => 4,
                'pages' => 710,
                'edition' => '2025/2026 Edition',
                'rating' => 4.95,
            ],

            // Bare Acts & International Standards
            [
                'title' => 'Companies Act 2017 (Annotated Bare Act with SECP Rules)',
                'author' => 'Securities and Exchange Commission of Pakistan',
                'isbn' => '978-969-800-417-8',
                'type' => 'Physical',
                'category' => 'Corporate & Business Law',
                'description' => 'The definitive official text of the Companies Act 2017, updated with all SECP notifications, circulars, and schedules.',
                'copies_total' => 15,
                'copies_available' => 11,
                'pages' => 580,
                'edition' => '2025/2026 Edition',
                'rating' => 4.96,
            ],
            [
                'title' => 'Income Tax Ordinance 2001 (Updated 2026 Edition by FBR)',
                'author' => 'Federal Board of Revenue (FBR) Pakistan',
                'isbn' => '978-969-800-501-4',
                'type' => 'Physical',
                'category' => 'Taxation & Fiscal Laws',
                'description' => 'Complete text of the Income Tax Ordinance 2001, updated through the Finance Act 2025/2026 with historical case law notes.',
                'copies_total' => 14,
                'copies_available' => 10,
                'pages' => 670,
                'edition' => '2026 Edition',
                'rating' => 4.98,
            ],
            [
                'title' => 'Sales Tax Act 1990 & Federal Excise Act (Official Reference)',
                'author' => 'Federal Board of Revenue (FBR) Pakistan',
                'isbn' => '978-969-800-590-8',
                'type' => 'Physical',
                'category' => 'Taxation & Fiscal Laws',
                'description' => 'Official bare act including provincial sales tax on services acts (PRA, SRB, KPRA, BRA) and relevant rules.',
                'copies_total' => 10,
                'copies_available' => 7,
                'pages' => 480,
                'edition' => '2026 Edition',
                'rating' => 4.91,
            ],
            [
                'title' => 'IFRS Standards 2025/2026 (Consolidated Red Book Part A & B)',
                'author' => 'IFRS Foundation / IASB',
                'isbn' => '978-1-914113-90-1',
                'type' => 'Physical',
                'category' => 'Accounting & Reporting',
                'description' => 'The complete authoritative text of International Financial Reporting Standards, International Accounting Standards, and IFRIC Interpretations.',
                'copies_total' => 8,
                'copies_available' => 5,
                'pages' => 2400,
                'edition' => '2025/2026 Global Edition',
                'rating' => 4.99,
            ],
            [
                'title' => 'Handbook of International Quality Control & Auditing (ISAs)',
                'author' => 'IAASB / International Federation of Accountants (IFAC)',
                'isbn' => '978-1-60815-450-2',
                'type' => 'Physical',
                'category' => 'Audit & Assurance',
                'description' => 'Complete compilation of International Standards on Auditing (ISA 200 to 810) and International Standards on Quality Management (ISQM 1 & 2).',
                'copies_total' => 8,
                'copies_available' => 6,
                'pages' => 1650,
                'edition' => 'Latest Edition',
                'rating' => 4.97,
            ],
            [
                'title' => 'Code of Ethics for Chartered Accountants (ICAP Edition)',
                'author' => 'The Institute of Chartered Accountants of Pakistan',
                'isbn' => '978-969-700-090-0',
                'type' => 'Digital',
                'category' => 'Audit & Assurance',
                'description' => 'Fundamental principles of integrity, objectivity, professional competence, confidentiality, and professional behavior.',
                'copies_total' => 30,
                'copies_available' => 30,
                'pages' => 260,
                'edition' => 'Revised Edition',
                'rating' => 4.92,
            ],
            [
                'title' => 'ICAP Past Exam Papers & Examiner Comments (2020-2025 Compendium)',
                'author' => 'ICAP Examination Department',
                'isbn' => '978-969-700-999-0',
                'type' => 'Digital',
                'category' => 'Exam Preparation',
                'description' => 'Official collection of previous examination papers, suggested answers, marking plans, and examiner commentary across all CAF subjects.',
                'copies_total' => 50,
                'copies_available' => 50,
                'pages' => 980,
                'edition' => '2026 Edition',
                'rating' => 4.99,
            ],
            [
                'title' => 'Cost Accounting: A Managerial Emphasis by Horngren',
                'author' => 'Charles T. Horngren, Srikant M. Datar',
                'isbn' => '978-0134475585',
                'type' => 'Physical',
                'category' => 'Cost & Management Accounting',
                'description' => 'The world-renowned reference text on management accounting, activity-based costing, and strategic decision making.',
                'copies_total' => 5,
                'copies_available' => 4,
                'pages' => 880,
                'edition' => '16th Global Edition',
                'rating' => 4.93,
            ],
            [
                'title' => 'Financial Management and Policy by James C. Van Horne',
                'author' => 'James C. Van Horne, John M. Wachowicz',
                'isbn' => '978-0273713630',
                'type' => 'Physical',
                'category' => 'Financial Analysis & Strategy',
                'description' => 'Classic textbook explaining corporate valuation, capital structure theory, leasing, and dividend policies.',
                'copies_total' => 5,
                'copies_available' => 3,
                'pages' => 760,
                'edition' => '13th Edition',
                'rating' => 4.88,
            ],
            [
                'title' => 'Economics of Pakistan (Theory & Practice) by M. Saeed Nasir',
                'author' => 'Prof. M. Saeed Nasir',
                'isbn' => '978-969-424-050-2',
                'type' => 'Physical',
                'category' => 'Economics & Business',
                'description' => 'Comprehensive treatise on agriculture, industry, foreign trade, monetary policy, and public finance in Pakistan.',
                'copies_total' => 6,
                'copies_available' => 5,
                'pages' => 490,
                'edition' => 'Updated Edition',
                'rating' => 4.79,
            ],
        ];

        $createdBookIds = [];
        $primaryLibraryId = $createdLibraries[1]; // Lahore

        foreach ($booksCatalog as $bIndex => $b) {
            // Distribute across libraries, with primary focus on Lahore and Karachi
            $targetLibId = ($bIndex % 3 === 0) ? $primaryLibraryId : ($createdLibraries[($bIndex % 10) + 1] ?? $primaryLibraryId);

            $existingBook = Book::where('isbn', $b['isbn'])->where('library_id', $targetLibId)->first();
            if ($existingBook) {
                $createdBookIds[] = $existingBook->id;
                continue;
            }

            $bookId = DB::table('books')->insertGetId([
                'library_id' => $targetLibId,
                'title' => $b['title'],
                'author' => $b['author'],
                'isbn' => $b['isbn'],
                'type' => $b['type'],
                'category' => $b['category'],
                'cover' => null,
                'description' => $b['description'],
                'availability' => 'available',
                'location' => 'Rack ' . chr(65 + ($bIndex % 6)) . '-' . str_pad(($bIndex % 8) + 1, 2, '0', STR_PAD_LEFT) . ', Shelf ' . (($bIndex % 4) + 1),
                'digital_access' => ($b['type'] === 'Digital' ? json_encode(['url' => 'https://lms.icap.org.pk/books/' . $b['isbn'] . '.pdf', 'file_size' => '18.4 MB']) : null),
                'uploaded_by' => 'ICAP Academic Directorate',
                'upload_date' => now()->subMonths(3),
                'download_count' => ($b['type'] === 'Digital' ? rand(150, 480) : 0),
                'publisher' => ($b['author'] === 'The Institute of Chartered Accountants of Pakistan' ? 'ICAP Publications' : 'Professional Academic Press'),
                'publication_year' => 2025,
                'edition' => $b['edition'],
                'language' => 'English',
                'pages' => $b['pages'],
                'tags' => json_encode(['ICAP', 'Chartered Accountancy', $b['category'], 'Study Text']),
                'rating' => $b['rating'],
                'copies_total' => $b['copies_total'],
                'copies_available' => $b['copies_available'],
                'borrowing_period' => 14,
                'renewal_limit' => 2,
                'qr_code' => 'QR-BOOK-' . $b['isbn'],
                'created_at' => now()->subMonths(2),
                'updated_at' => now(),
            ]);

            $createdBookIds[] = $bookId;
        }

        // ---------------------------------------------------------------------
        // 7. BOOK RESERVATIONS (PENDING, APPROVED, COLLECTED, RETURNED, OVERDUE)
        // ---------------------------------------------------------------------
        $this->command->info('📖 Generating realistic Book Reservations and Borrowing history...');

        // Clean previous reservations for fresh demo accuracy
        DB::table('book_reservations')->truncate();

        // Reservations for Asif Ali (Showcase Student)
        // 1. Currently Borrowed (due in 6 days)
        DB::table('book_reservations')->insert([
            'user_id' => $asif->id,
            'book_id' => $createdBookIds[5] ?? 1, // FAR-1
            'due_date' => now()->addDays(6),
            'returned_at' => null,
            'status' => 'collected',
            'created_at' => now()->subDays(8),
            'updated_at' => now()->subDays(8),
        ]);

        // 2. Approved reservation ready for pickup
        DB::table('book_reservations')->insert([
            'user_id' => $asif->id,
            'book_id' => $createdBookIds[11] ?? 2, // Company Law
            'due_date' => now()->addDays(2),
            'returned_at' => null,
            'status' => 'approved',
            'created_at' => now()->subHours(18),
            'updated_at' => now()->subHours(10),
        ]);

        // 3. Pending reservation requested today
        DB::table('book_reservations')->insert([
            'user_id' => $asif->id,
            'book_id' => $createdBookIds[20] ?? 3, // Income Tax Ordinance 2001
            'due_date' => now()->addDays(14),
            'returned_at' => null,
            'status' => 'pending',
            'created_at' => now()->subHours(2),
            'updated_at' => now()->subHours(2),
        ]);

        // 4. Past Returned Book 1
        DB::table('book_reservations')->insert([
            'user_id' => $asif->id,
            'book_id' => $createdBookIds[0] ?? 1, // Intro to Accounting
            'due_date' => now()->subDays(15),
            'returned_at' => now()->subDays(16),
            'status' => 'returned',
            'created_at' => now()->subDays(30),
            'updated_at' => now()->subDays(16),
        ]);

        // 5. Past Returned Book 2
        DB::table('book_reservations')->insert([
            'user_id' => $asif->id,
            'book_id' => $createdBookIds[7] ?? 1, // Cost Accounting
            'due_date' => now()->subDays(5),
            'returned_at' => now()->subDays(6),
            'status' => 'returned',
            'created_at' => now()->subDays(20),
            'updated_at' => now()->subDays(6),
        ]);

        // Additional reservations for other students across all libraries
        foreach ($studentIds as $idx => $stId) {
            if ($stId === $asif->id) continue;

            $bId = $createdBookIds[$idx % count($createdBookIds)];

            // 1. Pending reservations (for librarians to review on their dashboard!)
            if ($idx % 3 === 0) {
                DB::table('book_reservations')->insert([
                    'user_id' => $stId,
                    'book_id' => $bId,
                    'due_date' => now()->addDays(14),
                    'returned_at' => null,
                    'status' => 'pending',
                    'created_at' => now()->subHours(rand(1, 12)),
                    'updated_at' => now()->subHours(rand(1, 12)),
                ]);
            }

            // 2. Approved (ready for collection)
            if ($idx % 4 === 0) {
                DB::table('book_reservations')->insert([
                    'user_id' => $stId,
                    'book_id' => $createdBookIds[($idx + 3) % count($createdBookIds)],
                    'due_date' => now()->addDays(rand(1, 3)),
                    'returned_at' => null,
                    'status' => 'approved',
                    'created_at' => now()->subDays(1),
                    'updated_at' => now()->subHours(6),
                ]);
            }

            // 3. Collected (currently borrowed)
            if ($idx % 2 === 0) {
                DB::table('book_reservations')->insert([
                    'user_id' => $stId,
                    'book_id' => $createdBookIds[($idx + 5) % count($createdBookIds)],
                    'due_date' => now()->addDays(rand(4, 12)),
                    'returned_at' => null,
                    'status' => 'collected',
                    'created_at' => now()->subDays(rand(3, 7)),
                    'updated_at' => now()->subDays(rand(3, 7)),
                ]);
            }

            // 4. Overdue (shows overdue alert for librarian!)
            if ($idx === 2 || $idx === 7 || $idx === 12) {
                DB::table('book_reservations')->insert([
                    'user_id' => $stId,
                    'book_id' => $createdBookIds[($idx + 7) % count($createdBookIds)],
                    'due_date' => now()->subDays(rand(2, 6)),
                    'returned_at' => null,
                    'status' => 'collected', // collected + past due = overdue
                    'created_at' => now()->subDays(20),
                    'updated_at' => now()->subDays(20),
                ]);
            }

            // 5. Past Returned
            DB::table('book_reservations')->insert([
                'user_id' => $stId,
                'book_id' => $createdBookIds[($idx + 2) % count($createdBookIds)],
                'due_date' => now()->subDays(rand(10, 25)),
                'returned_at' => now()->subDays(rand(11, 26)),
                'status' => 'returned',
                'created_at' => now()->subDays(rand(30, 50)),
                'updated_at' => now()->subDays(rand(11, 26)),
            ]);
        }

        // ---------------------------------------------------------------------
        // 8. SEAT BOOKINGS, ATTENDANCE & VIBRANT STUDENT ANALYTICS
        // ---------------------------------------------------------------------
        $this->command->info('🪑 Generating cohesive Seat Bookings, Attendance, and Analytics...');

        DB::table('attendance')->truncate();
        DB::table('seat_bookings')->truncate();

        // Get seats for library 1 (Lahore)
        $lahoreSeats = Seat::whereHas('floor', function($q) use ($primaryLibraryId) {
            $q->where('library_id', $primaryLibraryId);
        })->get();
        if ($lahoreSeats->isEmpty()) {
            $lahoreSeats = Seat::take(30)->get();
        }

        // --- ASIF ALI (STUDENT) SEAT BOOKINGS ---
        // A) ACTIVE CHECKED-IN BOOKING TODAY (Right now!)
        $asifCurrentSeat = $lahoreSeats->first();
        if ($asifCurrentSeat) {
            $todayBookingTime = now()->subMinutes(80);
            $todayCheckInTime = now()->subMinutes(75);
            $todayEndTime = now()->addMinutes(180); // 3 hours in future!

            $bId = DB::table('seat_bookings')->insertGetId([
                'user_id' => $asif->id,
                'seat_id' => $asifCurrentSeat->id,
                'library_id' => $primaryLibraryId,
                'booking_time' => $todayBookingTime,
                'check_in_time' => $todayCheckInTime,
                'check_out_time' => null,
                'scheduled_end_time' => $todayEndTime,
                'status' => 'checked_in',
                'qr_scanned' => true,
                'qr_scanned_at' => $todayCheckInTime,
                'total_minutes' => 0,
                'created_at' => $todayBookingTime,
                'updated_at' => now(),
            ]);

            // Mark seat as occupied
            $asifCurrentSeat->update(['status' => 'occupied']);

            // Attendance
            DB::table('attendance')->insert([
                'user_id' => $asif->id,
                'library_id' => $primaryLibraryId,
                'seat_booking_id' => $bId,
                'date' => Carbon::today()->toDateString(),
                'check_in_time' => $todayCheckInTime,
                'check_out_time' => null,
                'total_minutes' => 0,
                'marked_manually' => false,
                'created_at' => $todayCheckInTime,
                'updated_at' => now(),
            ]);
        }

        // B) UPCOMING BOOKING TOMORROW
        $asifTomorrowSeat = $lahoreSeats->skip(1)->first() ?? $asifCurrentSeat;
        if ($asifTomorrowSeat) {
            $tmrBookingTime = Carbon::tomorrow()->setTime(10, 0, 0);
            $tmrEndTime = Carbon::tomorrow()->setTime(14, 0, 0);

            DB::table('seat_bookings')->insert([
                'user_id' => $asif->id,
                'seat_id' => $asifTomorrowSeat->id,
                'library_id' => $primaryLibraryId,
                'booking_time' => $tmrBookingTime,
                'check_in_time' => null,
                'check_out_time' => null,
                'scheduled_end_time' => $tmrEndTime,
                'status' => 'booked',
                'qr_scanned' => false,
                'qr_scanned_at' => null,
                'total_minutes' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // C) PAST 30 DAYS COMPLETED BOOKINGS FOR ASIF ALI (Producing 70+ Hours & 8-Day Streak!)
        // Days 1 through 8 (Past 8 consecutive days = Active Streak!)
        // Plus 14 more days spread over days 9 to 30.
        $asifStudyDays = [
            1, 2, 3, 4, 5, 6, 7, 8, // Streak
            10, 11, 13, 14, 16, 17, 18, 20, 21, 23, 24, 26, 27, 29 // Additional monthly sessions
        ];

        foreach ($asifStudyDays as $daysAgo) {
            $sessionDate = Carbon::today()->subDays($daysAgo);
            
            // Bias hour towards Evening (17:00 - 21:00) so Peak Study Time = Evening!
            $startHour = ($daysAgo % 3 === 0) ? 14 : 17; // 5:00 PM
            $durationHours = ($daysAgo % 2 === 0) ? 4 : 3.5;
            $durationMinutes = (int)($durationHours * 60);

            $inTime = $sessionDate->copy()->setTime($startHour, rand(0, 10), 0);
            $outTime = $inTime->copy()->addMinutes($durationMinutes);

            // 85% Lahore, 10% Karachi, 5% Islamabad for Top Study Spots
            $chosenLibId = ($daysAgo == 10 || $daysAgo == 21) ? ($createdLibraries[2] ?? $primaryLibraryId) : (($daysAgo == 27) ? ($createdLibraries[3] ?? $primaryLibraryId) : $primaryLibraryId);
            $seat = $lahoreSeats->random();

            $sbId = DB::table('seat_bookings')->insertGetId([
                'user_id' => $asif->id,
                'seat_id' => $seat->id,
                'library_id' => $chosenLibId,
                'booking_time' => $inTime,
                'check_in_time' => $inTime,
                'check_out_time' => $outTime,
                'scheduled_end_time' => $outTime,
                'status' => 'checked_out',
                'qr_scanned' => true,
                'qr_scanned_at' => $inTime,
                'total_minutes' => $durationMinutes,
                'created_at' => $inTime,
                'updated_at' => $outTime,
            ]);

            // Attendance
            DB::table('attendance')->insert([
                'user_id' => $asif->id,
                'library_id' => $chosenLibId,
                'seat_booking_id' => $sbId,
                'date' => $sessionDate->toDateString(),
                'check_in_time' => $inTime,
                'check_out_time' => $outTime,
                'total_minutes' => $durationMinutes,
                'marked_manually' => false,
                'created_at' => $inTime,
                'updated_at' => $outTime,
            ]);
        }

        // Study Streaks record for Asif Ali
        DB::table('study_streaks')->updateOrInsert(
            ['user_id' => $asif->id],
            [
                'current_streak' => 8,
                'longest_streak' => 21,
                'last_study_date' => Carbon::today()->toDateString(),
                'total_study_days' => 23,
                'created_at' => now()->subDays(60),
                'updated_at' => now(),
            ]
        );

        // --- SYSTEM-WIDE SEAT BOOKINGS FOR ALL 10 LIBRARIES ---
        $allSeatsByLib = [];
        foreach ($createdLibraries as $lId) {
            $allSeatsByLib[$lId] = Seat::whereHas('floor', function($q) use ($lId) {
                $q->where('library_id', $lId);
            })->get();
        }

        foreach ($createdLibraries as $lIndex => $libId) {
            $seats = $allSeatsByLib[$libId] ?? collect();
            if ($seats->isEmpty()) continue;

            // 1. TODAY'S ACTIVE BOOKINGS (3 to 6 per library right now!)
            $activeCount = min(rand(4, 7), $seats->count());
            for ($a = 0; $a < $activeCount; $a++) {
                $stUser = $studentIds[($lIndex * 3 + $a) % count($studentIds)];
                if ($stUser === $asif->id) continue;
                $seat = $seats[$a];

                $bTime = now()->subMinutes(rand(45, 120));
                $ciTime = $bTime->copy()->addMinutes(rand(2, 8));
                $eTime = now()->addMinutes(rand(90, 240));

                $sbId = DB::table('seat_bookings')->insertGetId([
                    'user_id' => $stUser,
                    'seat_id' => $seat->id,
                    'library_id' => $libId,
                    'booking_time' => $bTime,
                    'check_in_time' => $ciTime,
                    'check_out_time' => null,
                    'scheduled_end_time' => $eTime,
                    'status' => 'checked_in',
                    'qr_scanned' => true,
                    'qr_scanned_at' => $ciTime,
                    'total_minutes' => 0,
                    'created_at' => $bTime,
                    'updated_at' => now(),
                ]);

                $seat->update(['status' => 'occupied']);

                DB::table('attendance')->insert([
                    'user_id' => $stUser,
                    'library_id' => $libId,
                    'seat_booking_id' => $sbId,
                    'date' => Carbon::today()->toDateString(),
                    'check_in_time' => $ciTime,
                    'check_out_time' => null,
                    'total_minutes' => 0,
                    'marked_manually' => false,
                    'created_at' => $ciTime,
                    'updated_at' => now(),
                ]);
            }

            // 2. TODAY'S UPCOMING BOOKINGS (2 to 4 per library)
            for ($u = 0; $u < 3; $u++) {
                $stUser = $studentIds[($lIndex * 2 + $u + 5) % count($studentIds)];
                if ($stUser === $asif->id) continue;
                $seatIdx = ($activeCount + $u) % $seats->count();
                $seat = $seats[$seatIdx];

                $bTime = now()->addMinutes(rand(30, 180));
                $eTime = $bTime->copy()->addHours(2);

                DB::table('seat_bookings')->insert([
                    'user_id' => $stUser,
                    'seat_id' => $seat->id,
                    'library_id' => $libId,
                    'booking_time' => $bTime,
                    'check_in_time' => null,
                    'check_out_time' => null,
                    'scheduled_end_time' => $eTime,
                    'status' => 'booked',
                    'qr_scanned' => false,
                    'qr_scanned_at' => null,
                    'total_minutes' => 0,
                    'created_at' => now()->subHours(1),
                    'updated_at' => now(),
                ]);

                if ($seat->status !== 'occupied') {
                    $seat->update(['status' => 'reserved']);
                }
            }

            // 3. TODAY'S EARLIER COMPLETED SESSIONS (Morning: 09:00 - 13:00)
            for ($c = 0; $c < 4; $c++) {
                $stUser = $studentIds[($lIndex + $c + 8) % count($studentIds)];
                if ($stUser === $asif->id) continue;
                $seat = $seats->random();

                $bTime = Carbon::today()->setTime(8, rand(30, 50), 0);
                $ciTime = $bTime->copy()->addMinutes(rand(3, 8));
                $coTime = Carbon::today()->setTime(12, rand(30, 59), 0);
                $mins = $ciTime->diffInMinutes($coTime);

                $sbId = DB::table('seat_bookings')->insertGetId([
                    'user_id' => $stUser,
                    'seat_id' => $seat->id,
                    'library_id' => $libId,
                    'booking_time' => $bTime,
                    'check_in_time' => $ciTime,
                    'check_out_time' => $coTime,
                    'scheduled_end_time' => $coTime,
                    'status' => 'checked_out',
                    'qr_scanned' => true,
                    'qr_scanned_at' => $ciTime,
                    'total_minutes' => $mins,
                    'created_at' => $bTime,
                    'updated_at' => $coTime,
                ]);

                DB::table('attendance')->insert([
                    'user_id' => $stUser,
                    'library_id' => $libId,
                    'seat_booking_id' => $sbId,
                    'date' => Carbon::today()->toDateString(),
                    'check_in_time' => $ciTime,
                    'check_out_time' => $coTime,
                    'total_minutes' => $mins,
                    'marked_manually' => false,
                    'created_at' => $ciTime,
                    'updated_at' => $coTime,
                ]);
            }

            // 4. HISTORICAL SESSIONS OVER PAST 45 DAYS (Rich daily & monthly analytics charts)
            for ($hDay = 1; $hDay <= 40; $hDay++) {
                $sessDate = Carbon::today()->subDays($hDay);
                $sessionsThisDay = rand(3, 7);

                for ($s = 0; $s < $sessionsThisDay; $s++) {
                    $stUser = $studentIds[($lIndex + $hDay + $s) % count($studentIds)];
                    if ($stUser === $asif->id) continue;
                    $seat = $seats->random();

                    $sHour = ($s % 3 == 0) ? 10 : (($s % 3 == 1) ? 14 : 17);
                    $sMin = rand(0, 30);
                    $in = $sessDate->copy()->setTime($sHour, $sMin, 0);
                    $duration = rand(150, 270);
                    $out = $in->copy()->addMinutes($duration);

                    $isNoShow = ($s === 0 && $hDay % 9 === 0);

                    $sbId = DB::table('seat_bookings')->insertGetId([
                        'user_id' => $stUser,
                        'seat_id' => $seat->id,
                        'library_id' => $libId,
                        'booking_time' => $in,
                        'check_in_time' => $isNoShow ? null : $in,
                        'check_out_time' => $isNoShow ? null : $out,
                        'scheduled_end_time' => $out,
                        'status' => $isNoShow ? 'no_show' : 'checked_out',
                        'qr_scanned' => !$isNoShow,
                        'qr_scanned_at' => $isNoShow ? null : $in,
                        'total_minutes' => $isNoShow ? 0 : $duration,
                        'created_at' => $in,
                        'updated_at' => $out,
                    ]);

                    if (!$isNoShow) {
                        DB::table('attendance')->insert([
                            'user_id' => $stUser,
                            'library_id' => $libId,
                            'seat_booking_id' => $sbId,
                            'date' => $sessDate->toDateString(),
                            'check_in_time' => $in,
                            'check_out_time' => $out,
                            'total_minutes' => $duration,
                            'marked_manually' => false,
                            'created_at' => $in,
                            'updated_at' => $out,
                        ]);
                    }
                }
            }
        }

        // ---------------------------------------------------------------------
        // 9. ICAP SEMINARS, EXAM BOOTCAMPS & EVENTS
        // ---------------------------------------------------------------------
        $this->command->info('🎯 Creating ICAP Seminars, Workshops and Events...');

        DB::table('event_registrations')->truncate();
        DB::table('events')->truncate();

        $eventsData = [
            [
                'library_id' => $createdLibraries[1], // Lahore
                'title' => 'CAF Exam Strategy & Time Management Masterclass',
                'description' => 'Comprehensive guidance session by ICAP gold medalists on solving financial accounting and audit case studies under exam conditions.',
                'date' => Carbon::today()->addDays(5)->toDateString(),
                'start_time' => '15:00:00',
                'end_time' => '18:00:00',
                'venue' => 'Main Auditorium, ICAP Gulberg Lahore',
                'capacity' => 120,
                'registered' => 84,
                'is_paid' => false,
                'price' => 0.00,
                'speakers' => json_encode(['FCA Muhammad Imran (Council Member)', 'ACA Salman Aslam (Gold Medalist FAR-1)']),
                'target_audience' => json_encode(['CAF Stage Trainees and Students']),
            ],
            [
                'library_id' => $createdLibraries[2], // Karachi
                'title' => 'Finance Act 2026: Tax Planning & Corporate Compliance',
                'description' => 'In-depth review of recent income tax and sales tax amendments, corporate tax rates, and digital invoicing rules by top tax practitioners.',
                'date' => Carbon::today()->addDays(12)->toDateString(),
                'start_time' => '16:00:00',
                'end_time' => '19:30:00',
                'venue' => 'ICAP Executive Hall, Clifton Karachi',
                'capacity' => 100,
                'registered' => 72,
                'is_paid' => false,
                'price' => 0.00,
                'speakers' => json_encode(['FCA Shabbar Zaidi (Former Chairman FBR)', 'FCA Asif Kasbati (Tax Partner)']),
                'target_audience' => json_encode(['CAF-2', 'CFAP-5', 'CA Qualified Professionals']),
            ],
            [
                'library_id' => $createdLibraries[3], // Islamabad
                'title' => 'IFRS 18 Masterclass: Presentation and Disclosure in Financial Statements',
                'description' => 'Mastering the revolutionary changes in the statement of profit or loss, operating profit definitions, and management performance measures.',
                'date' => Carbon::today()->addDays(18)->toDateString(),
                'start_time' => '14:30:00',
                'end_time' => '17:30:00',
                'venue' => 'Margalla Conference Room, ICAP Islamabad',
                'capacity' => 90,
                'registered' => 58,
                'is_paid' => false,
                'price' => 0.00,
                'speakers' => json_encode(['FCA Zulfikar Causer (IFRS Technical Committee)']),
                'target_audience' => json_encode(['CFAP-1', 'CAF-5', 'Professional Accountants']),
            ],
            [
                'library_id' => $createdLibraries[1], // Lahore
                'title' => 'CA Trainee Articleship Induction & Firm Selection Workshop',
                'description' => 'Guidance on training contracts, Big-4 and mid-tier firm interviews, resume preparation, and articleship regulations.',
                'date' => Carbon::today()->addDays(24)->toDateString(),
                'start_time' => '15:30:00',
                'end_time' => '18:00:00',
                'venue' => 'Conference Room B, ICAP Lahore',
                'capacity' => 80,
                'registered' => 65,
                'is_paid' => false,
                'price' => 0.00,
                'speakers' => json_encode(['FCA Farrukh Rehman', 'HR Heads of Big-4 Firms']),
                'target_audience' => json_encode(['CAF Qualified Students Seeking Training']),
            ],
        ];

        foreach ($eventsData as $ed) {
            $eId = DB::table('events')->insertGetId([
                'library_id' => $ed['library_id'],
                'created_by' => $superAdminId,
                'organizer_id' => $superAdminId,
                'title' => $ed['title'],
                'description' => $ed['description'],
                'date' => $ed['date'],
                'event_type' => 'workshop',
                'start_time' => $ed['start_time'],
                'end_time' => $ed['end_time'],
                'venue' => $ed['venue'],
                'location' => $ed['venue'],
                'capacity' => $ed['capacity'],
                'max_participants' => $ed['capacity'],
                'registered' => $ed['registered'],
                'waitlist' => 0,
                'type' => 'seminar',
                'is_paid' => $ed['is_paid'],
                'price' => $ed['price'],
                'status' => 'upcoming',
                'is_active' => true,
                'speakers' => $ed['speakers'],
                'target_audience' => $ed['target_audience'],
                'created_at' => now()->subDays(5),
                'updated_at' => now(),
            ]);

            // Register Asif Ali for Event 1 & 2
            if ($ed['library_id'] === $createdLibraries[1] || $ed['library_id'] === $createdLibraries[2]) {
                DB::table('event_registrations')->insert([
                    'event_id' => $eId,
                    'user_id' => $asif->id,
                    'status' => 'approved',
                    'registered_at' => now()->subDays(2),
                    'amount_paid' => 0.00,
                    'payment_status' => 'paid',
                    'attended' => false,
                    'created_at' => now()->subDays(2),
                    'updated_at' => now(),
                ]);
            }

            // Register other students
            for ($r = 0; $r < 15; $r++) {
                $rUser = $studentIds[($r + 1) % count($studentIds)];
                if ($rUser === $asif->id) continue;

                DB::table('event_registrations')->insert([
                    'event_id' => $eId,
                    'user_id' => $rUser,
                    'status' => 'approved',
                    'registered_at' => now()->subDays(rand(1, 4)),
                    'amount_paid' => 0.00,
                    'payment_status' => 'paid',
                    'attended' => false,
                    'created_at' => now()->subDays(rand(1, 4)),
                    'updated_at' => now(),
                ]);
            }
        }

        // ---------------------------------------------------------------------
        // 10. STUDENT LIBRARY REVIEWS
        // ---------------------------------------------------------------------
        $this->command->info('⭐ Adding genuine Pakistani Student Library Reviews...');

        DB::table('library_reviews')->truncate();

        $reviewsList = [
            ['rating' => 5, 'comment' => 'The quiet zone on the 1st floor is unmatched for CAF exam prep. Fast internet and cold AC throughout.'],
            ['rating' => 5, 'comment' => 'Very peaceful environment. Librarian is extremely helpful in issuing bare acts and reference textbooks.'],
            ['rating' => 4, 'comment' => 'Excellent study carrels with power sockets. Solar UPS ensures no disruption during study hours.'],
            ['rating' => 5, 'comment' => 'Best ICAP library facility in Pakistan. Clean namaz area and comfortable ergonomic chairs.'],
            ['rating' => 5, 'comment' => 'Great initiative! Being able to reserve seats and books directly through the app saves so much time.'],
            ['rating' => 4, 'comment' => 'Spacious reading hall with good natural lighting. Discussion cabins are great for group case studies.'],
        ];

        foreach ($createdLibraries as $lId) {
            foreach ($reviewsList as $idx => $rev) {
                $revUser = $studentIds[($idx + $lId) % count($studentIds)];
                DB::table('library_reviews')->insert([
                    'user_id' => $revUser,
                    'library_id' => $lId,
                    'rating' => $rev['rating'],
                    'comment' => $rev['comment'],
                    'created_at' => now()->subDays(rand(3, 25)),
                    'updated_at' => now(),
                ]);
            }
        }

        $this->command->info('🎉 ICAP Demo Data Seeding completed successfully with 100% precision!');
        } finally {
            DB::statement('SET FOREIGN_KEY_CHECKS=1;');
        }
    }
}
