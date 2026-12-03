<?php

namespace App\Models;

use App\LunchDays;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    /**
     * Component name of "Pietūs", whose place on the cashier screen depends on the day.
     */
    public const LUNCH_COMPONENT = 'pietus';

    protected $fillable = ['name', 'component_name', 'position'];

    /**
     * Give every new category its default "Visi" subcategory.
     */
    protected static function booted(): void
    {
        static::created(function (Category $category): void {
            Subcategory::firstOrCreate(
                ['category_id' => $category->id, 'name' => Subcategory::DEFAULT_NAME],
                ['position' => 0],
            );
        });
    }

    /**
     * Categories in their saved order, with "Pietūs" first on working days and last on
     * weekends and public holidays.
     *
     * @return Collection<int, Category>
     */
    public static function inCashierOrder(): Collection
    {
        [$lunch, $others] = self::orderBy('position')->get()
            ->partition(fn (Category $category): bool => $category->isLunch());

        return LunchDays::isWorkingDay(now('Europe/Vilnius'))
            ? $lunch->concat($others)->values()
            : $others->concat($lunch)->values();
    }

    public function isLunch(): bool
    {
        return $this->component_name === self::LUNCH_COMPONENT;
    }

    public function subcategories(): HasMany
    {
        return $this->hasMany(Subcategory::class);
    }
}
