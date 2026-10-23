<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\BookReservation;
use Illuminate\Http\Request;

class BookController extends Controller
{
    public function index(Request $request)
    {
        $query = Book::with('library');

        $user = $request->user();

        // 1. Explicit Library Filter
        if ($request->filled('library_id') && (int)$request->input('library_id') > 0) {
            $libId = (int)$request->input('library_id');
            $query->where(function($q) use ($libId) {
                $q->where('library_id', $libId)
                  ->orWhereNull('library_id');
            });
        } elseif (($request->filled('lat') && $request->filled('lng')) || ($request->filled('latitude') && $request->filled('longitude'))) {
            $lat = (float) ($request->input('lat', $request->input('latitude')));
            $lng = (float) ($request->input('lng', $request->input('longitude')));
            $radius = (float) ($request->input('radius_km', $request->input('radius', 50)));

            // Find nearby active library IDs using Haversine formula
            $nearbyLibIds = \App\Models\Library::where('is_active', true)
                ->whereNotNull('latitude')
                ->whereNotNull('longitude')
                ->select('id')
                ->selectRaw("
                    ( 6371 * acos( LEAST(1.0, GREATEST(-1.0, 
                        cos( radians(?) ) *
                        cos( radians( latitude ) ) *
                        cos( radians( longitude ) - radians(?) ) +
                        sin( radians(?) ) *
                        sin( radians( latitude ) )
                    )) ) ) AS distance_km
                ", [$lat, $lng, $lat])
                ->having('distance_km', '<=', $radius)
                ->orderBy('distance_km')
                ->pluck('id');

            if ($nearbyLibIds->isNotEmpty()) {
                $query->where(function($q) use ($nearbyLibIds) {
                    $q->whereIn('library_id', $nearbyLibIds)
                      ->orWhereNull('library_id')
                      ->orWhere('type', 'digital');
                });
            }
        }

        // Filter by type
        if ($request->has('type') && !empty($request->type)) {
            $query->where('type', $request->type);
        }

        // Filter by category
        if ($request->has('category') && !empty($request->category)) {
            $query->where('category', $request->category);
        }

        // Filter by favorites
        if ($request->has('favorites') && filter_var($request->favorites, FILTER_VALIDATE_BOOLEAN) && $user) {
            $favBookIds = \App\Models\BookFavorite::where('user_id', $user->id)->pluck('book_id');
            $query->whereIn('id', $favBookIds);
        }

        // Search
        if ($request->has('search') && !empty($request->search)) {
            $query->where(function($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('author', 'like', '%' . $request->search . '%')
                  ->orWhere('isbn', 'like', '%' . $request->search . '%');
            });
        }

        $books = $query->orderBy('title')->get();

        $userFavIds = $user ? \App\Models\BookFavorite::where('user_id', $user->id)->pluck('book_id')->toArray() : [];

        $data = $books->map(function ($book) use ($userFavIds) {
            $digitalFile = null;
            if ($book->digital_access) {
                if (is_array($book->digital_access) && isset($book->digital_access['file_url'])) {
                    $digitalFile = $book->digital_access['file_url'];
                } elseif (is_string($book->digital_access)) {
                    $digitalFile = $book->digital_access;
                }
            }
            if ($digitalFile) {
                if (!filter_var($digitalFile, FILTER_VALIDATE_URL)) {
                    $clean = ltrim(preg_replace('/^\/?storage\/?/', '', $digitalFile), '/');
                    $digitalFile = url('storage/' . $clean);
                }
            }

            $activeRes = $book->reservations()->whereIn('status', ['pending', 'approved', 'collected', 'overdue'])->count();
            $copiesTotal = $book->type === 'physical' ? max(1, (int)($book->copies_total ?: 1)) : 0;
            $copiesAvailable = $book->type === 'physical' ? max(0, $copiesTotal - $activeRes) : 999;
            $isAvailable = $book->type === 'digital' || $copiesAvailable > 0;

            return [
                'id' => $book->id,
                'title' => $book->title,
                'author' => $book->author,
                'isbn' => $book->isbn,
                'description' => $book->description,
                'cover' => $book->cover,
                'cover_url' => $book->cover_url,
                'type' => $book->type,
                'category' => $book->category,
                'availability' => $isAvailable ? 'available' : 'reserved',
                'is_available' => $isAvailable,
                'is_favorite' => in_array($book->id, $userFavIds),
                'copies_total' => $copiesTotal,
                'total_copies' => $copiesTotal,
                'copies_available' => $copiesAvailable,
                'available_copies' => $copiesAvailable,
                'active_reservations' => $activeRes,
                'location' => $book->location,
                'publisher' => $book->publisher,
                'publication_year' => $book->publication_year,
                'edition' => $book->edition,
                'language' => $book->language,
                'pages' => $book->pages,
                'borrowing_period' => $book->borrowing_period ?: 14,
                'digital_access' => $book->digital_access,
                'digital_file_url' => $digitalFile,
                'library' => $book->library ? [
                    'id' => $book->library->id,
                    'name' => $book->library->name,
                    'address' => $book->library->address,
                    'city' => $book->library->city,
                    'phone' => $book->library->phone,
                    'opening_time' => $book->library->opening_time,
                    'closing_time' => $book->library->closing_time,
                ] : null,
            ];
        });

        return response()->json($data);
    }

    public function show(Request $request, $id)
    {
        $book = Book::with('library')->findOrFail($id);
        $user = $request->user();
        
        $digitalFile = null;
        if ($book->digital_access) {
            if (is_array($book->digital_access) && isset($book->digital_access['file_url'])) {
                $digitalFile = $book->digital_access['file_url'];
            } elseif (is_string($book->digital_access)) {
                $digitalFile = $book->digital_access;
            }
        }
        if ($digitalFile) {
            if (!filter_var($digitalFile, FILTER_VALIDATE_URL)) {
                $clean = ltrim(preg_replace('/^\/?storage\/?/', '', $digitalFile), '/');
                $digitalFile = url('storage/' . $clean);
            }
        }

        $activeRes = $book->reservations()->whereIn('status', ['pending', 'approved', 'collected', 'overdue'])->count();
        $copiesTotal = $book->type === 'physical' ? max(1, (int)($book->copies_total ?: 1)) : 0;
        $copiesAvailable = $book->type === 'physical' ? max(0, $copiesTotal - $activeRes) : 999;
        $isAvailable = $book->type === 'digital' || $copiesAvailable > 0;
        $isFav = $user ? \App\Models\BookFavorite::where('user_id', $user->id)->where('book_id', $book->id)->exists() : false;

        $data = [
            'id' => $book->id,
            'title' => $book->title,
            'author' => $book->author,
            'isbn' => $book->isbn,
            'description' => $book->description,
            'cover' => $book->cover,
            'cover_url' => $book->cover_url,
            'type' => $book->type,
            'category' => $book->category,
            'availability' => $isAvailable ? 'available' : 'reserved',
            'is_available' => $isAvailable,
            'is_favorite' => $isFav,
            'copies_total' => $copiesTotal,
            'total_copies' => $copiesTotal,
            'copies_available' => $copiesAvailable,
            'available_copies' => $copiesAvailable,
            'active_reservations' => $activeRes,
            'location' => $book->location,
            'publisher' => $book->publisher,
            'publication_year' => $book->publication_year,
            'edition' => $book->edition,
            'language' => $book->language,
            'pages' => $book->pages,
            'borrowing_period' => $book->borrowing_period ?: 14,
            'digital_access' => $book->digital_access,
            'digital_file_url' => $digitalFile,
            'library' => $book->library ? [
                'id' => $book->library->id,
                'name' => $book->library->name,
                'address' => $book->library->address,
                'city' => $book->library->city,
                'phone' => $book->library->phone,
                'opening_time' => $book->library->opening_time,
                'closing_time' => $book->library->closing_time,
            ] : null,
        ];

        return response()->json($data);
    }

    public function toggleFavorite(Request $request, $id)
    {
        $user = $request->user();
        $book = Book::findOrFail($id);

        $fav = \App\Models\BookFavorite::where('user_id', $user->id)
            ->where('book_id', $book->id)
            ->first();

        if ($fav) {
            $fav->delete();
            $isFav = false;
        } else {
            \App\Models\BookFavorite::create([
                'user_id' => $user->id,
                'book_id' => $book->id,
            ]);
            $isFav = true;
        }

        return response()->json([
            'is_favorite' => $isFav,
            'message' => $isFav ? 'Added to favorites' : 'Removed from favorites',
        ]);
    }

    public function reserve(Request $request, $id)
    {
        $user = $request->user();
        $book = Book::with('library')->findOrFail($id);

        if ($book->type === 'physical') {
            // Check if student already has an active reservation for this book
            $alreadyReserved = BookReservation::where('user_id', $user->id)
                ->where('book_id', $book->id)
                ->whereIn('status', ['pending', 'approved', 'collected', 'overdue'])
                ->exists();
            if ($alreadyReserved) {
                return response()->json([
                    'message' => 'You already have an active reservation for this book.'
                ], 400);
            }

            // Check if copies are available
            $activeCount = $book->reservations()
                ->whereIn('status', ['pending', 'approved', 'collected', 'overdue'])
                ->count();
            $totalCopies = max(1, (int)($book->copies_total ?: 1));

            if ($activeCount >= $totalCopies) {
                $book->syncAvailability();
                return response()->json([
                    'message' => 'All copies of this book are currently reserved. Please try again later.'
                ], 400);
            }
        }

        // Location-based reservation restriction
        $library = $book->library;
        if ($request->latitude && $request->longitude && $library && $library->latitude && $library->longitude) {
            $distance = $this->calculateDistance(
                $request->latitude, $request->longitude,
                $library->latitude, $library->longitude
            );
            if ($distance > 50000) { // 50 km in meters
                return response()->json([
                    'message' => 'You can only reserve books at libraries near your current location. This library is too far away.'
                ], 403);
            }
        }

        if ($book->availability !== 'available') {
            return response()->json(['message' => 'Book is not available'], 400);
        }

        // Load active subscription with plan details
        $activeSubscription = $user->activeSubscription()->with('subscriptionPlan')->first();

        if (!$activeSubscription) {
            return response()->json(['message' => 'You need an active subscription to reserve books'], 400);
        }

        $plan = $activeSubscription->subscriptionPlan;

        if (!$plan) {
            return response()->json(['message' => 'Invalid subscription plan'], 400);
        }

        // Get the book reservation limit (default to unlimited if null or 0)
        $bookLimit = $plan->book_reservations_limit ?? -1;
        
        // If limit is 0, treat as no limit allowed (shouldn't happen, but handle it)
        if ($bookLimit === 0) {
            $bookLimit = -1;
        }

        // Check book reservation limit (skip if -1 which means unlimited)
        if ($bookLimit !== -1) {
            // Count active book reservations for this user
            $activeReservations = BookReservation::where('user_id', $user->id)
                ->whereIn('status', ['pending', 'approved', 'collected', 'pending_return', 'overdue'])
                ->count();

            if ($activeReservations >= $bookLimit) {
                return response()->json([
                    'message' => "You have reached your book reservation limit ({$bookLimit}). Please return existing reservations first.",
                    'limit' => $bookLimit,
                    'current' => $activeReservations
                ], 400);
            }
        }

        // Check books access limit (total reservations in the current subscription period)
        $booksAccessLimit = $plan->books_access_limit ?? -1;
        if ($booksAccessLimit === 0) {
            $booksAccessLimit = -1;
        }

        if ($booksAccessLimit !== -1) {
            $totalPeriodReservations = BookReservation::where('user_id', $user->id)
                ->where('created_at', '>=', $activeSubscription->started_at)
                ->whereIn('status', ['pending', 'approved', 'collected', 'pending_return', 'returned', 'overdue'])
                ->count();

            if ($totalPeriodReservations >= $booksAccessLimit) {
                return response()->json([
                    'message' => "You have reached your total books access limit for this subscription period ({$booksAccessLimit}).",
                    'limit' => $booksAccessLimit,
                    'current' => $totalPeriodReservations
                ], 400);
            }
        }

        // Check system max books per student setting
        $sysMaxBooks = (int)\App\Models\SystemSetting::get('max_books_per_student', 3);
        $currentActiveBooks = BookReservation::where('user_id', $user->id)
            ->whereIn('status', ['pending', 'approved', 'collected', 'pending_return', 'overdue'])
            ->count();

        if ($sysMaxBooks > 0 && $currentActiveBooks >= $sysMaxBooks) {
            return response()->json([
                'message' => "System limit reached: You can hold a maximum of {$sysMaxBooks} physical books at a time."
            ], 400);
        }

        $sysMaxDays = (int)\App\Models\SystemSetting::get('max_book_reservation_days', 14);
        $maxDays = min($book->borrowing_period ?: $sysMaxDays, $sysMaxDays);
        $rawDays = $request->input('days') ?? $request->input('duration_days') ?? $request->input('durationDays') ?? $maxDays;
        $days = (int)$rawDays;
        if ($days < 1) $days = 1;
        if ($days > $maxDays) $days = $maxDays;

        $reservation = BookReservation::create([
            'user_id' => $user->id,
            'book_id' => $book->id,
            'due_date' => now()->addDays($days),
            'status' => 'pending',
        ]);

        $book->syncAvailability();

        return response()->json([
            'message' => 'Book reservation request submitted successfully. Awaiting librarian approval.',
            'reservation' => $reservation,
            'due_date' => $reservation->due_date->format('Y-m-d H:i:s'),
            'book' => $book->fresh(),
        ], 201);
    }

    /**
     * Cancel a pending book reservation
     */
    public function cancelReservation(Request $request, $id)
    {
        $user = $request->user();
        $reservation = BookReservation::where('id', $id)
            ->where('user_id', $user->id)
            ->where('status', 'pending')
            ->firstOrFail();

        $reservation->update(['status' => 'rejected']);
        $reservation->book->syncAvailability();

        return response()->json([
            'message' => 'Book reservation cancelled successfully.'
        ]);
    }

    /**
     * Get current user's book reservations
     */
    public function getMyReservations(Request $request)
    {
        $user = $request->user();

        $reservations = BookReservation::with(['book', 'book.library'])
            ->where('user_id', $user->id)
            ->whereIn('status', ['pending', 'approved', 'rejected', 'collected', 'pending_return', 'returned', 'overdue'])
            ->orderBy('created_at', 'desc')
            ->get();

        // Update overdue status
        foreach ($reservations as $reservation) {
            if ($reservation->isOverdue()) {
                $reservation->update(['status' => 'overdue']);
            }
        }

        return response()->json($reservations);
    }

    /**
     * Confirm book pickup
     */
    public function pickUpBook(Request $request, $id)
    {
        $user = $request->user();
        
        $reservation = BookReservation::where('id', $id)
            ->where('user_id', $user->id)
            ->where('status', 'approved')
            ->firstOrFail();

        // Update status to collected
        $reservation->update([
            'status' => 'collected'
        ]);

        return response()->json([
            'message' => 'Book picked up successfully. Happy reading!',
            'reservation' => $reservation
        ]);
    }

    /**
     * Request to return a book
     */
    public function returnBook(Request $request, $id)
    {
        $user = $request->user();
        
        $reservation = BookReservation::where('id', $id)
            ->where('user_id', $user->id)
            ->whereIn('status', ['collected', 'overdue'])
            ->firstOrFail();

        // Update status to pending_return
        $reservation->update([
            'status' => 'pending_return'
        ]);

        return response()->json([
            'message' => 'Return request submitted successfully. Please wait for librarian approval.',
            'reservation' => $reservation
        ]);
    }

    public function downloadDigital(Request $request, $id)
    {
        if (!\App\Models\SystemSetting::get('allow_digital_book_downloads', true)) {
            return response()->json([
                'message' => 'Digital book PDF downloads are currently disabled in system settings.'
            ], 403);
        }

        $book = Book::findOrFail($id);
        if ($book->type !== 'digital' && !$book->digital_access) {
            return response()->json(['message' => 'Digital format is not available for this book'], 400);
        }

        return response()->json([
            'download_url' => $book->digital_access ? asset('storage/' . $book->digital_access) : null,
            'message' => 'Digital book access permitted.'
        ]);
    }

    private function calculateDistance($lat1, $lon1, $lat2, $lon2)
    {
        $earthRadius = 6371000; // meters

        $dLat = deg2rad($lat2 - $lat1);
        $dLon = deg2rad($lon2 - $lon1);

        $a = sin($dLat / 2) * sin($dLat / 2) +
             cos(deg2rad($lat1)) * cos(deg2rad($lat2)) *
             sin($dLon / 2) * sin($dLon / 2);

        $c = 2 * atan2(sqrt($a), sqrt(1 - $a));

        return $earthRadius * $c;
    }
}
