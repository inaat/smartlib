<?php

namespace App\Services;

use App\Models\User;
use Firebase\JWT\JWT;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PushNotificationService
{
    /**
     * Get Google OAuth2 access token for Firebase HTTP v1 API.
     */
    public static function getAccessToken(): ?string
    {
        return Cache::remember('firebase_fcm_access_token', 3000, function () {
            $credentialsPath = storage_path('app/firebase-service-account.json');

            if (!file_exists($credentialsPath)) {
                Log::warning('Firebase service account credentials file not found at: ' . $credentialsPath);
                return null;
            }

            try {
                $credentials = json_decode(file_get_contents($credentialsPath), true);
                if (empty($credentials['client_email']) || empty($credentials['private_key'])) {
                    Log::warning('Invalid Firebase service account format.');
                    return null;
                }

                $now = time();
                $payload = [
                    'iss' => $credentials['client_email'],
                    'sub' => $credentials['client_email'],
                    'aud' => 'https://oauth2.googleapis.com/token',
                    'iat' => $now,
                    'exp' => $now + 3600,
                    'scope' => 'https://www.googleapis.com/auth/firebase.messaging',
                ];

                $jwt = JWT::encode($payload, $credentials['private_key'], 'RS256');

                $response = Http::asForm()->post('https://oauth2.googleapis.com/token', [
                    'grant_type' => 'urn:ietf:params:oauth:grant-type:jwt-bearer',
                    'assertion' => $jwt,
                ]);

                if ($response->successful()) {
                    return $response->json('access_token');
                }

                Log::error('Failed to obtain Firebase OAuth token: ' . $response->body());
                return null;
            } catch (\Throwable $e) {
                Log::error('Error generating Firebase access token: ' . $e->getMessage());
                return null;
            }
        });
    }

    /**
     * Send push notification to a specific device FCM token.
     */
    public static function sendToToken(string $fcmToken, string $title, string $body, array $data = []): bool
    {
        if (empty($fcmToken)) {
            return false;
        }

        $credentialsPath = storage_path('app/firebase-service-account.json');
        if (!file_exists($credentialsPath)) {
            return false;
        }

        $credentials = json_decode(file_get_contents($credentialsPath), true);
        $projectId = $credentials['project_id'] ?? 'smartlib-924';

        $accessToken = self::getAccessToken();
        if (!$accessToken) {
            return false;
        }

        $channelId = (isset($data['type']) && strtolower($data['type']) === 'booking')
            ? 'smartlib_bookings_channel'
            : 'smartlib_alerts_channel';

        // Prepare string-only data payload for FCM
        $stringData = [];
        foreach ($data as $key => $val) {
            $stringData[(string) $key] = is_array($val) ? json_encode($val) : (string) $val;
        }
        $stringData['title'] = $title;
        $stringData['body'] = $body;

        $payload = [
            'message' => [
                'token' => $fcmToken,
                'notification' => [
                    'title' => $title,
                    'body' => $body,
                ],
                'data' => $stringData,
                'android' => [
                    'priority' => 'HIGH',
                    'notification' => [
                        'channel_id' => $channelId,
                        'sound' => 'default',
                        'default_vibrate_timings' => true,
                        'notification_priority' => 'PRIORITY_MAX',
                        'visibility' => 'PUBLIC',
                    ],
                ],
            ],
        ];

        try {
            $response = Http::withToken($accessToken)
                ->post("https://fcm.googleapis.com/v1/projects/{$projectId}/messages:send", $payload);

            if ($response->successful()) {
                Log::info("FCM push notification sent successfully to token [{$title}]");
                return true;
            }

            $responseBody = $response->json();
            $errorCode = $responseBody['error']['details'][0]['errorCode'] ?? null;

            if (in_array($errorCode, ['UNREGISTERED', 'INVALID_ARGUMENT'])) {
                Log::warning("FCM Token is invalid or unregistered. Clearing stale token.");
                User::where('fcm_token', $fcmToken)->update(['fcm_token' => null]);
            }

            Log::warning('FCM message send error: ' . $response->body());
            return false;
        } catch (\Throwable $e) {
            Log::error('FCM HTTP send exception: ' . $e->getMessage());
            return false;
        }
    }

    /**
     * Send push notification to a user by ID.
     */
    public static function sendToUser(int|string $userId, string $title, string $body, array $data = []): bool
    {
        $user = User::find($userId);
        if (!$user || empty($user->fcm_token)) {
            return false;
        }

        return self::sendToToken($user->fcm_token, $title, $body, $data);
    }
}
