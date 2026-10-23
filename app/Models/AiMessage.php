<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AiMessage extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'id',
        'conversation_id',
        'user_id',
        'role',
        'mode',
        'content',
        'structured_response',
        'is_helpful',
        'is_saved',
    ];

    protected $casts = [
        'structured_response' => 'array',
        'is_helpful' => 'boolean',
        'is_saved' => 'boolean',
    ];

    public function conversation(): BelongsTo
    {
        return $this->belongsTo(AiConversation::class, 'conversation_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
