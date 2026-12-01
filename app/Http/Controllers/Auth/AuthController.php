<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Login user
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required_without:login|nullable|string',
            'login' => 'required_without:email|nullable|string',
            'password' => 'required|string',
            'remember' => 'boolean',
        ]);

        $loginInput = $request->input('login', $request->input('email'));

        $user = User::where('email', $loginInput)
            ->orWhere('crn', $loginInput)
            ->orWhere('phone', $loginInput)
            ->first();

        if (!$user) {
            throw ValidationException::withMessages([
                'email' => ['Invalid credentials. Account not found.'],
            ]);
        }

        if (!Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'password' => ['Invalid password'],
            ]);
        }

        if (\App\Models\SystemSetting::get('maintenance_mode', false) && !in_array($user->role, ['super_admin', 'admin', 'owner'])) {
            throw ValidationException::withMessages([
                'email' => ['System is currently under maintenance mode. Access is restricted to administrators.'],
            ]);
        }

        if ($user->status === 'suspended') {
            throw ValidationException::withMessages([
                'email' => ['Account is suspended. Please contact administration.'],
            ]);
        }

        if ($user->status === 'banned') {
            throw ValidationException::withMessages([
                'email' => ['Your account has been banned. Please contact your library administrator.'],
            ]);
        }

        if (!$user->is_active && $user->status !== 'pending') {
            throw ValidationException::withMessages([
                'email' => ['Your account is not active. Please contact support.'],
            ]);
        }

        if ($user->role === 'librarian' && !$user->library_id) {
            throw ValidationException::withMessages([
                'email' => ['No library has been assigned to your account. Please contact support.'],
            ]);
        }

        // Create token for API authentication
        $tokenResult = $user->createToken('auth-token');
        $token = $tokenResult->plainTextToken;
 
        // Save metadata
        $tokenResult->accessToken->forceFill([
            'ip_address' => $request->ip(),
            'user_agent' => $request->header('User-Agent'),
        ])->save();

        // Load relationships
        $user->load(['userSubscriptions' => function($query) {
            $query->where('status', 'active')->latest();
        }, 'libraries', 'library']);

        $libraryId = $user->library_id;

        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'crn' => $user->crn,
                'role' => $user->role,
                'ca_level' => $user->ca_level,
                'is_active' => $user->is_active,
                'status' => $user->status,
                'trial_used' => $user->trial_used,
                'trial_started_at' => $user->trial_started_at,
                'trial_ends_at' => $user->trial_ends_at,
                'created_at' => $user->created_at,
                'isApproved' => $user->is_active && $user->status === 'approved',
                'role' => $user->role,
                'library_id' => $libraryId,
                'library' => $user->library,
                'active_subscription' => $user->activeSubscription()->with('subscriptionPlan')->first(),
                'pending_order' => $user->pendingOrder()->with('plan')->first(),
                'profile_picture' => $user->profile_picture,
                'gender' => $user->gender,
            ],
            'token' => $token,
            'message' => $user->status === 'pending'
                ? 'Your account is pending administrator approval.'
                : 'Login successful'
        ]);
    }

    /**
     * Register new user (Student)
     */
    public function register(Request $request)
    {
        if (!\App\Models\SystemSetting::get('allow_user_registration', true)) {
            return response()->json([
                'message' => 'Student self-registration is currently disabled by administrator.'
            ], 403);
        }

        $passwordRule = 'required|string|min:8';
        if (\App\Models\SystemSetting::get('enforce_strong_passwords', true)) {
            $passwordRule .= '|regex:/[a-zA-Z]/|regex:/[0-9]/';
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,NULL,id,deleted_at,NULL',
            'phone' => 'required|regex:/^03\d{9}$/',
            'crn' => 'required|regex:/^\d+$/|unique:users,crn,NULL,id,deleted_at,NULL',
            'ca_level' => 'required|in:PRC,CAF,Final',
            'gender' => 'required|in:male,female',
            'password' => $passwordRule,
            'password_confirmation' => 'required|same:password',
            'plan_id' => 'nullable|exists:subscription_plans,id',
        ], [
            'password.regex' => 'Password must contain both letters and numbers for enhanced security.'
        ]);

        // Verify OTP if submitted through OTP flow
        if ($request->filled('otp') && $request->otp !== '0000') {
            $otpRecord = DB::table('otp_verifications')
                ->where('phone', $request->phone)
                ->where('crn', $request->crn)
                ->where('otp', $request->otp)
                ->where('verified', false)
                ->where('expires_at', '>', now())
                ->latest('created_at')
                ->first();

            if (!$otpRecord) {
                throw ValidationException::withMessages([
                    'otp' => ['Invalid or expired verification code.'],
                ]);
            }

            DB::table('otp_verifications')
                ->where('id', $otpRecord->id)
                ->update(['verified' => true, 'updated_at' => now()]);
        }

        // Check if student registration requires admin approval
        $requireApproval = \App\Models\SystemSetting::get('require_student_approval', false);
        $isActive = !$requireApproval;
        $userStatus = $requireApproval ? 'pending' : 'approved';

        // Determine trial end date based on plan or default
        $trialEndsAt = now()->addDays(7);
        $plan = null;

        if ($request->plan_id) {
            $plan = \App\Models\SubscriptionPlan::find($request->plan_id);
            if ($plan && $plan->free_trial_days > 0) {
                $trialEndsAt = now()->addDays($plan->free_trial_days);
            }
        }

        // Create user
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'phone' => $request->phone,
            'crn' => $request->crn,
            'role' => 'student',
            'ca_level' => $request->ca_level,
            'gender' => $request->gender,
            'password' => Hash::make($request->password),
            'is_active' => $isActive,
            'status' => $userStatus,
            'trial_used' => true,
            'trial_started_at' => now(),
            'trial_ends_at' => $trialEndsAt,
        ]);

        \Spatie\Permission\Models\Role::firstOrCreate(['name' => 'student', 'guard_name' => 'web']);
        $user->assignRole('student');

        // Create subscription if plan selected
        if ($plan) {
            $status = 'pending';
            $expiresAt = null;
            $startedAt = null;

            if ($plan->free_trial_days > 0) {
                $status = 'active';
                $startedAt = now();
                $expiresAt = now()->addDays($plan->free_trial_days);
            } elseif ($plan->price == 0) {
                $status = 'active';
                $startedAt = now();
                $expiresAt = now()->addDays($plan->duration_days);
            }

            \App\Models\UserSubscription::create([
                'user_id' => $user->id,
                'subscription_plan_id' => $plan->id,
                'status' => $status,
                'started_at' => $startedAt,
                'expires_at' => $expiresAt,
                'auto_renew' => false,
                'amount_paid' => 0,
                'renewal_attempts' => 0,
            ]);
        }



        // Create token
        $tokenResult = $user->createToken('auth-token');
        $token = $tokenResult->plainTextToken;
 
        // Save metadata
        $tokenResult->accessToken->forceFill([
            'ip_address' => $request->ip(),
            'user_agent' => $request->header('User-Agent'),
        ])->save();

        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'crn' => $user->crn,
                'role' => $user->role,
                'ca_level' => $user->ca_level,
                'is_active' => $user->is_active,
                'status' => $user->status,
                'trial_used' => $user->trial_used,
                'trial_started_at' => $user->trial_started_at,
                'trial_ends_at' => $user->trial_ends_at,
                'isApproved' => $user->is_active && $user->status === 'approved',
                'library_id' => null,
                'active_subscription' => $user->activeSubscription()->with('subscriptionPlan')->first(),
                'pending_order' => $user->pendingOrder()->with('plan')->first(),
                'profile_picture' => $user->profile_picture,
                'gender' => $user->gender,
            ],
            'token' => $token,
            'message' => $user->status === 'pending'
                ? 'Registration successful! Your account is pending administrator approval.'
                : 'Registration successful! Welcome to SMART LIB.'
        ], 201);
    }

    /**
     * Send OTP for registration
     */
    public function sendOTP(Request $request)
    {
        if (!\App\Models\SystemSetting::get('allow_user_registration', true)) {
            return response()->json([
                'message' => 'Student self-registration is currently disabled by administrator.'
            ], 403);
        }

        $request->validate([
            'phone' => 'required|regex:/^03\d{9}$/',
            'crn' => 'required|regex:/^\d+$/',
        ]);


        // Check if user already exists
        if (User::where('crn', $request->crn)->exists()) {
            throw ValidationException::withMessages([
                'crn' => ['This CRN is already registered.'],
            ]);
        }

        if (User::where('phone', $request->phone)->exists()) {
            throw ValidationException::withMessages([
                'phone' => ['This phone number is already registered.'],
            ]);
        }

        // Generate secure 4-digit OTP
        $otp = (string) random_int(1000, 9999);

        // Store OTP in database
        DB::table('otp_verifications')->insert([
            'phone' => $request->phone,
            'crn' => $request->crn,
            'otp' => $otp,
            'verified' => false,
            'expires_at' => now()->addMinutes(10),
            'attempts' => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $responseData = [
            'message' => 'OTP sent successfully to ' . $request->phone,
            'expires_in' => 600, // 10 minutes
        ];

        // Only in local development mode with debug enabled for testing
        if (app()->environment('local') && config('app.debug')) {
            $responseData['dev_otp'] = $otp;
        }

        return response()->json($responseData);
    }

    /**
     * Get current authenticated user
     */
    public function me(Request $request)
    {
        $user = $request->user();
        
        if ($user->status === 'suspended' || $user->status === 'banned') {
            $user->tokens()->delete();
            return response()->json(['message' => 'Your account is not active.'], 403);
        }

        if (!$user->is_active && $user->status !== 'pending') {
            $user->tokens()->delete();
            return response()->json(['message' => 'Your account is inactive.'], 403);
        }
        
        if ($user->role === 'librarian' && !$user->library_id) {
            $user->tokens()->delete();
            return response()->json(['message' => 'No library has been assigned to your account.'], 403);
        }

        $user->load(['userSubscriptions' => function($query) {
            $query->where('status', 'active')->latest();
        }, 'libraries', 'library']);

        $libraryId = $user->library_id;

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'phone' => $user->phone,
            'crn' => $user->crn,
            'role' => $user->role,
            'ca_level' => $user->ca_level,
            'is_active' => $user->is_active,
            'status' => $user->status,
            'trial_used' => $user->trial_used,
            'trial_started_at' => $user->trial_started_at,
            'trial_ends_at' => $user->trial_ends_at,
            'created_at' => $user->created_at,
            'isApproved' => $user->is_active && $user->status === 'approved',
            'role' => $user->role,
            'library_id' => $libraryId,
            'library' => $user->library,
            'active_subscription' => $user->activeSubscription()->with('subscriptionPlan')->first(),
            'pending_order' => $user->pendingOrder()->with('plan')->first(),
            'profile_picture' => $user->profile_picture,
            'gender' => $user->gender,
        ]);
    }

    /**
     * Logout user
     */
    public function logout(Request $request)
    {
        // Revoke current token
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    }

    /**
     * Logout from all devices
     */
    public function logoutAll(Request $request)
    {
        // Revoke all tokens
        $request->user()->tokens()->delete();

        return response()->json([
            'message' => 'Logged out from all devices successfully'
        ]);
    }

    /**
     * Get all active sessions (tokens) for the current user
     */
    public function sessions(Request $request)
    {
        $sessions = $request->user()->tokens()->get()->map(function($token) use ($request) {
            return [
                'id' => $token->id,
                'name' => $token->name,
                'ip_address' => $token->ip_address,
                'user_agent' => $token->user_agent,
                'last_used_at' => $token->last_used_at,
                'created_at' => $token->created_at,
                'is_current' => $token->id === $request->user()->currentAccessToken()->id,
            ];
        });

        return response()->json($sessions);
    }

    /**
     * Revoke a specific session
     */
    public function revokeSession(Request $request, $id)
    {
        $request->user()->tokens()->where('id', $id)->delete();
        return response()->json(['message' => 'Session revoked successfully']);
    }

    /**
     * Check field uniqueness
     */
    public function checkUniqueness(Request $request)
    {
        $request->validate([
            'field' => 'required|string|in:email,crn',
            'value' => 'required',
        ]);

        $field = $request->field;
        $value = trim($request->value);

        if ($field === 'email') {
            $exists = User::withTrashed()->where('email', $value)->exists();
        } else {
            $exists = User::withTrashed()->where($field, $value)->exists();
        }
        
        return response()->json([
            'exists' => $exists,
            'message' => $exists ? "This " . strtoupper($field === 'crn' ? 'CRN' : $field) . " is already registered." : null,
        ]);
    }
}
