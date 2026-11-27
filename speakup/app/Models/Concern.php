<?php

namespace App\Enums;

namespace App\Models;


use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Enums\ConcernStatus;

class Concern extends Model
{
    /** @use HasFactory<\Database\Factories\ConcernFactory> */
    use HasFactory;

    protected $fillable = ['title', 'body'];

    protected function casts(): array
    {
        return [
            'status' => ConcernStatus::class,
            'reviewed_at' => 'datetime'
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function reviewer()
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }
}
