<?php

use App\Livewire\Buttons\LunchDishes;
use App\Livewire\KasaCategorySection;
use App\Livewire\KasaMenu;
use App\Livewire\Menu\CreateForm\LunchDishesCreateForm;
use App\Livewire\Menu\CreateForm\LunchToppingsCreateForm;
use App\Livewire\Menu\Tables\LunchDishesTable;
use App\Livewire\MenuCategory;
use App\Livewire\MenuCategoryTables;
use App\Livewire\Orders\OrdersList;
use App\LunchDays;
use App\Models\Category;
use App\Models\FreeNumbers;
use App\Models\KitchenOrderItem;
use App\Models\LunchDish;
use App\Models\LunchTopping;
use App\Models\Order;
use App\Models\OtherProduct;
use App\Models\Subcategory;
use App\Models\Topping;
use Carbon\CarbonImmutable;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\LunchSeeder;
use Livewire\Livewire;

beforeEach(function () {
    Category::create(['name' => 'Čeburekai', 'component_name' => 'ceburekai', 'position' => 1]);
    Category::create(['name' => 'Kiti', 'component_name' => 'other', 'position' => 2]);
    Topping::create(['name' => 'Grybai', 'price' => 0.80, 'sign' => 'G', 'position' => 0]);
    Topping::create(['name' => 'Sūris', 'price' => 1.00, 'sign' => 'S', 'position' => 1]);
    $this->seed(LunchSeeder::class);
    $this->category = Category::where('component_name', 'pietus')->sole();
    $this->dish = LunchDish::where('number', 1)->sole();
});

it('seeds the lunch dishes for the kitchen with the current čeburekai toppings', function () {
    $visi = Subcategory::where('category_id', $this->category->id)->where('name', 'Visi')->sole();

    expect(LunchDish::orderBy('position')->get()->map(fn (LunchDish $dish) => [$dish->name, (float) $dish->price])->all())->toBe([
        ['Pietūs 1 – komplektas + sriuba', 6.9],
        ['Pietūs 2 – komplektas + sultinys', 6.9],
        ['Pietūs 3 – sūris + sultinys', 6.9],
        ['Pietūs 4 – sūris + sriuba', 6.9],
        ['Šaltibarščiai', 3.5],
    ])
        ->and(LunchDish::where('for_kitchen', true)->where('subcategory_id', $visi->id)->count())->toBe(5)
        ->and(LunchTopping::orderBy('position')->pluck('price', 'name')->map(fn ($price) => (float) $price)->all())
        ->toBe(['Grybai' => 0.8, 'Sūris' => 1.0]);
});

it('changes nothing when the seeder is run again', function () {
    $this->dish->update(['name' => 'Dienos pietūs', 'price' => 7.50]);
    LunchDish::where('number', 5)->delete();
    $this->category->update(['name' => 'Dienos pietūs']);

    $this->seed(LunchSeeder::class);

    expect(LunchDish::count())->toBe(4)
        ->and($this->dish->fresh()->name)->toBe('Dienos pietūs')
        ->and((float) $this->dish->fresh()->price)->toBe(7.5)
        ->and(LunchTopping::count())->toBe(2)
        ->and(Category::pluck('name')->all())->toBe(['Čeburekai', 'Kiti', 'Dienos pietūs']);
});

it('leaves the existing products and cart alone', function () {
    $this->category->delete();
    LunchDish::query()->delete();
    LunchTopping::query()->delete();
    $product = OtherProduct::create(['name' => 'Šaltibarščiai', 'price' => 3.20, 'sign' => 'A']);
    Order::create(['name' => '[{"Šaltibarščiai":3.2}]', 'toppings' => '[]', 'takeaway' => false, 'order_price' => 3.2, 'category' => 4]);
    $tables = fn (): array => [OtherProduct::all()->toArray(), Topping::all()->toArray(), Order::all()->toArray(), Category::whereNot('component_name', 'pietus')->get()->toArray()];
    $before = $tables();

    $this->seed(LunchSeeder::class);

    expect($tables())->toBe($before)->and(LunchDish::count())->toBe(5);
});

it('is part of a fresh install', function () {
    Category::query()->delete();
    Topping::query()->delete();
    LunchDish::query()->delete();
    LunchTopping::query()->delete();

    $this->seed(DatabaseSeeder::class);

    expect(LunchDish::count())->toBe(5)->and(LunchTopping::count())->toBe(Topping::count());
});

it('puts lunch first on working days and last on other days', function (string $time, array $names) {
    $this->travelTo(CarbonImmutable::parse($time, 'Europe/Vilnius'));

    Livewire::test(KasaMenu::class)->assertSeeInOrder($names);
})->with([
    'Friday' => ['2026-12-04 12:00', ['Pietūs', 'Čeburekai', 'Kiti']],
    'Saturday just after midnight in Vilnius' => ['2026-12-05 00:30', ['Čeburekai', 'Kiti', 'Pietūs']],
    'Sunday' => ['2026-12-06 23:30', ['Čeburekai', 'Kiti', 'Pietūs']],
    'Monday just after midnight in Vilnius' => ['2026-12-07 00:30', ['Pietūs', 'Čeburekai', 'Kiti']],
    'Christmas Eve on a Thursday' => ['2026-12-24 12:00', ['Čeburekai', 'Kiti', 'Pietūs']],
]);

it('moves lunch when the till stays open overnight', function () {
    $this->travelTo(CarbonImmutable::parse('2026-12-04 22:00', 'Europe/Vilnius'));
    $menu = Livewire::test(KasaMenu::class)->assertSeeInOrder(['Pietūs', 'Čeburekai']);

    $this->travelTo(CarbonImmutable::parse('2026-12-05 09:00', 'Europe/Vilnius'));
    $menu->call('$refresh');

    expect(strip_tags($menu->html()))->toMatch('/Čeburekai.*Kiti.*Pietūs/su');
});

it('knows the Easter Mondays', function (string $date) {
    $easterMonday = CarbonImmutable::parse($date);

    expect(LunchDays::isWorkingDay($easterMonday))->toBeFalse()
        ->and(LunchDays::isWorkingDay($easterMonday->addDay()))->toBeTrue();
})->with(['2025-04-21', '2026-04-06', '2027-03-29', '2028-04-17', '2029-04-02', '2030-04-22']);

it('only lets the other categories be dragged', function () {
    $html = Livewire::test(KasaMenu::class)->html();

    expect(substr_count($html, 'data-sortable-id='))->toBe(2)
        ->and($html)->not->toContain('data-sortable-id="'.$this->category->id.'"');
});

it('opens the lunch dishes on the cashier screen', function () {
    Livewire::test(KasaCategorySection::class)
        ->call('showProductMenu', 'pietus', $this->category->id)
        ->assertSeeLivewire(LunchDishes::class)
        ->assertSee('Šaltibarščiai')
        ->assertSee('Grybai');
});

it('adds a dish with toppings and merges the same line', function () {
    $component = Livewire::test(LunchDishes::class)->call('chooseProduct', $this->dish->id)->assertSet('toppings', []);
    $component->set('toppings', ['Grybai', 'Sūris'])->call('addOrder')->assertDispatched('change-order');
    $component->set('toppings', ['Grybai', 'Sūris'])->call('addOrder');

    $order = Order::sole();
    expect((float) $order->order_price)->toBe(8.7)
        ->and($order->amount)->toBe(2)
        ->and($order->category)->toBe(LunchDish::ORDER_CATEGORY)
        ->and((bool) $order->for_kitchen)->toBeTrue();
});

it('sends the dish and its toppings to the kitchen and decrements the stock', function () {
    FreeNumbers::create(['number' => 1]);
    $this->dish->update(['left' => 5]);
    LunchTopping::where('name', 'Grybai')->update(['left' => 3]);
    Livewire::test(LunchDishes::class)
        ->call('chooseProduct', $this->dish->id)
        ->set('toppings', ['Grybai'])
        ->call('addOrder');

    ob_start();
    Livewire::test(OrdersList::class)->call('makeOrder');
    ob_end_clean();

    $item = KitchenOrderItem::sole();
    expect($item->name)->toBe('Pietūs 1 – komplektas + sriuba')
        ->and($item->toppings)->toBe(['Grybai'])
        ->and($this->dish->fresh()->left)->toBe(4)
        ->and(LunchTopping::where('name', 'Grybai')->value('left'))->toBe(2)
        ->and(Order::count())->toBe(0);
});

it('manages the dishes and toppings in the menu admin', function () {
    Livewire::test(MenuCategory::class)->assertSee('Pietūs')->assertSee('Pietų priedai');
    Livewire::test(MenuCategoryTables::class)->dispatch('category-button-clicked', buttonName: 'pietus', categoryId: $this->category->id)
        ->assertSeeLivewire(LunchDishesTable::class);

    Livewire::test(LunchDishesTable::class)
        ->call('editProduct', $this->dish->id)
        ->set('name', 'Naujas pavadinimas')
        ->call('save')
        ->assertHasNoErrors();
    Livewire::test(LunchDishesCreateForm::class)
        ->set('name', 'Pietūs 6')->set('price', '7,20')->set('subcategory_id', $this->dish->subcategory_id)
        ->call('save')
        ->assertHasNoErrors();
    Livewire::test(LunchToppingsCreateForm::class)->set('name', 'Grietinė')->set('price', '0,50')->call('save')->assertHasNoErrors();

    expect($this->dish->fresh()->name)->toBe('Naujas pavadinimas')
        ->and((float) LunchDish::where('name', 'Pietūs 6')->value('price'))->toBe(7.2)
        ->and((float) LunchTopping::where('name', 'Grietinė')->value('price'))->toBe(0.5);
});
