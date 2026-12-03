<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\LunchDish;
use App\Models\LunchTopping;
use App\Models\Subcategory;
use App\Models\Topping;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LunchSeeder extends Seeder
{
    /**
     * @var list<array{number: int, name: string, price: float, sign: string}>
     */
    private const DISHES = [
        ['number' => 1, 'name' => 'Pietūs 1 – komplektas + sriuba', 'price' => 6.90, 'sign' => 'P1'],
        ['number' => 2, 'name' => 'Pietūs 2 – komplektas + sultinys', 'price' => 6.90, 'sign' => 'P2'],
        ['number' => 3, 'name' => 'Pietūs 3 – sūris + sultinys', 'price' => 6.90, 'sign' => 'P3'],
        ['number' => 4, 'name' => 'Pietūs 4 – sūris + sriuba', 'price' => 6.90, 'sign' => 'P4'],
        ['number' => 5, 'name' => 'Šaltibarščiai', 'price' => 3.50, 'sign' => 'ŠB'],
    ];

    /**
     * Add the "Pietūs" category with its dishes and a copy of the current čeburekai toppings.
     *
     * Safe on a working till: it only adds rows, all or nothing, and does nothing once the
     * category exists, so names and prices edited in the menu are never overwritten.
     */
    public function run(): void
    {
        if (Category::where('component_name', Category::LUNCH_COMPONENT)->exists()) {
            $this->command?->info('Kategorija „Pietūs“ jau yra, niekas nepakeista.');

            return;
        }

        DB::transaction(function (): void {
            $category = Category::create([
                'name' => 'Pietūs',
                'component_name' => Category::LUNCH_COMPONENT,
                'position' => Category::max('position') + 1,
            ]);

            $defaultSubcategory = Subcategory::where('category_id', $category->id)
                ->where('name', Subcategory::DEFAULT_NAME)
                ->sole();

            foreach (self::DISHES as $position => $dish) {
                LunchDish::create([
                    ...$dish,
                    'position' => $position,
                    'for_kitchen' => true,
                    'subcategory_id' => $defaultSubcategory->id,
                ]);
            }

            foreach (Topping::orderBy('position')->get() as $topping) {
                LunchTopping::create($topping->only('name', 'price', 'sign', 'show', 'package', 'position'));
            }
        });

        $this->command?->info('Kategorija „Pietūs“ pridėta.');
    }
}
