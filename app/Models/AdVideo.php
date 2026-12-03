<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

/**
 * An advert video that the customer pickup screen (/orders) plays from time to time.
 * Files live on the "ads" disk (public/screen-videos) so the browser downloads them without PHP.
 */
class AdVideo extends Model
{
    /** @use HasFactory<\Database\Factories\AdVideoFactory> */
    use HasFactory;

    public const DISK = 'ads';

    public const ENABLED_CACHE_KEY = 'ads_enabled';

    public const INTERVAL_CACHE_KEY = 'ads_interval_minutes';

    public const DEFAULT_INTERVAL_MINUTES = 10;

    public const MIN_INTERVAL_MINUTES = 1;

    public const MAX_INTERVAL_MINUTES = 240;

    /** Largest video the settings page accepts, in megabytes. */
    public const MAX_SIZE_MB = 300;

    /** @var list<string> */
    public const EXTENSIONS = ['mp4', 'webm'];

    protected $fillable = ['file_name', 'poster_name', 'original_name', 'size', 'position', 'is_active'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }

    protected static function booted(): void
    {
        static::deleted(function (AdVideo $video): void {
            Storage::disk(self::DISK)->delete(array_filter([$video->file_name, $video->poster_name]));
        });
    }

    public static function isEnabled(): bool
    {
        return (bool) cache(self::ENABLED_CACHE_KEY, true);
    }

    public static function intervalMinutes(): int
    {
        return (int) cache(self::INTERVAL_CACHE_KEY, self::DEFAULT_INTERVAL_MINUTES);
    }

    /**
     * @param  Builder<AdVideo>  $query
     */
    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('position')->orderBy('id');
    }

    /**
     * Videos ticked "Rodyti" in the settings; only these reach the pickup screen.
     *
     * @param  Builder<AdVideo>  $query
     */
    public function scopeActive(Builder $query): void
    {
        $query->where('is_active', true);
    }

    /**
     * Public address of the file; the version suffix makes the screen re-download a replaced file.
     */
    public function url(): string
    {
        return Storage::disk(self::DISK)->url($this->file_name).'?v='.$this->updated_at?->timestamp;
    }

    /**
     * Small still frame shown next to the name in the settings; null until the browser has made one.
     */
    public function posterUrl(): ?string
    {
        return $this->poster_name === null ? null : Storage::disk(self::DISK)->url($this->poster_name);
    }
}
