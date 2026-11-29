<?php

/**
 * Measures SQL queries and server time for the kasa (POS) click paths.
 *
 * Usage (from the repo root):
 *   php .claude/skills/pos-perf-check/scripts/measure.php [--runs=5] [--json] [--sql] [--write]
 *
 * Read-only by default: it renders Livewire components and calls navigation actions,
 * it never adds to the cart or checks out.
 * --write also measures "add to cart" (addProduct) and empties the orders table after each
 * sample. It only runs against the throwaway SQLite made by compare_commits.sh (perf.sqlite).
 */

use App\Livewire\Buttons;
use App\Livewire\KasaCategorySection;
use App\Livewire\KasaMenu;
use App\Livewire\KasaOrders;
use App\Livewire\Orders\OrdersList;
use App\Livewire\ReadyOrders;
use App\Models\Category;
use App\Models\Subcategory;
use Illuminate\Support\Facades\DB;
use Livewire\Livewire;

$root = getcwd();
if (! file_exists($root.'/artisan')) {
    fwrite(STDERR, "Run this from the Laravel project root.\n");
    exit(1);
}

require $root.'/vendor/autoload.php';
$app = require $root.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$options = getopt('', ['runs::', 'json', 'sql', 'write']);
$runs = max(1, (int) ($options['runs'] ?? 5));
$asJson = isset($options['json']);
$showSql = isset($options['sql']);
$withWrites = isset($options['write']);

if ($withWrites && ! (config('database.default') === 'sqlite' && str_ends_with((string) config('database.connections.sqlite.database'), 'perf.sqlite'))) {
    fwrite(STDERR, "--write only runs on the perf.sqlite copy made by compare_commits.sh, not on this database.\n");
    exit(1);
}

$buttonComponents = [
    'ceburekai' => Buttons\Ceburekai::class,
    'kepiniai' => Buttons\Kepiniai::class,
    'drinks' => Buttons\Drinks::class,
    'other' => Buttons\OtherProducts::class,
    'bulviniai' => Buttons\PotatoDishes::class,
    'koldunai' => Buttons\KoldunaiDishes::class,
    'alkoholis' => Buttons\AlcoholicDrinks::class,
];

/**
 * @return array{queries: int, ms: float, sql: array<int, string>}
 */
$measure = function (callable $scenario): array {
    DB::flushQueryLog();
    DB::enableQueryLog();
    $start = hrtime(true);
    $scenario();
    $ms = (hrtime(true) - $start) / 1e6;
    $log = DB::getQueryLog();
    DB::disableQueryLog();

    return [
        'queries' => count($log),
        'ms' => $ms,
        'sql' => array_map(fn ($q) => $q['query'], $log),
    ];
};

/** @var array<string, callable> $scenarios */
$scenarios = [
    'poll: kasa-orders (every 5s)' => fn () => Livewire::test(KasaOrders::class),
    'poll: ready-orders (every 5s)' => fn () => Livewire::test(ReadyOrders::class),
    'render: kasa-menu' => fn () => Livewire::test(KasaMenu::class),
    'render: orders-list (cart)' => fn () => Livewire::test(OrdersList::class),
];

foreach (Category::query()->orderBy('position')->get() as $category) {
    $name = $category->component_name;
    $scenarios["click category: {$name}"] = fn () => Livewire::test(KasaCategorySection::class)
        ->call('showProductMenu', $name, $category->id);

    $subcategoryId = Subcategory::query()
        ->where('category_id', $category->id)
        ->orderBy('position')
        ->value('id');

    if ($subcategoryId && isset($buttonComponents[$name]) && class_exists($buttonComponents[$name])) {
        $scenarios["buttons: {$name} (subcategory {$subcategoryId})"] = fn () => Livewire::test(
            $buttonComponents[$name],
            ['subcategoryId' => $subcategoryId]
        );
    }
}

if ($withWrites) {
    $addToCart = [
        'drinks' => [Buttons\Drinks::class, App\Models\Drink::class],
        'alkoholis' => [Buttons\AlcoholicDrinks::class, App\Models\AlcoholicDrink::class],
        'kepiniai' => [Buttons\Kepiniai::class, App\Models\Kepiniai::class],
        'other' => [Buttons\OtherProducts::class, App\Models\OtherProduct::class],
    ];
    foreach ($addToCart as $name => [$component, $model]) {
        if (! class_exists($component) || ! class_exists($model) || ! ($product = $model::query()->first())) {
            continue;
        }
        $scenarios["add to cart: {$name}"] = function () use ($component, $product) {
            Livewire::test($component)->call('addProduct', $product->name, (string) $product->price);
        };
    }
}

$results = [];
foreach ($scenarios as $label => $scenario) {
    try {
        $measure($scenario);
        if ($withWrites) {
            App\Models\Order::query()->delete();
        }
        $samples = [];
        for ($i = 0; $i < $runs; $i++) {
            $samples[] = $measure($scenario);
            if ($withWrites) {
                App\Models\Order::query()->delete();
            }
        }
        $times = array_column($samples, 'ms');
        sort($times);
        $results[] = [
            'scenario' => $label,
            'queries' => $samples[0]['queries'],
            'median_ms' => round($times[intdiv(count($times), 2)], 1),
            'max_ms' => round(max($times), 1),
            'sql' => $samples[0]['sql'],
        ];
    } catch (Throwable $e) {
        $results[] = ['scenario' => $label, 'error' => $e->getMessage()];
    }
}

$environment = [
    'db' => config('database.default'),
    'cache_store' => config('cache.default'),
    'session_driver' => config('session.driver'),
    'app_debug' => config('app.debug'),
    'sentry_traces_sample_rate' => config('sentry.traces_sample_rate'),
    'boost_enabled' => config('boost.enabled'),
    'opcache' => function_exists('opcache_get_status') && (opcache_get_status(false)['opcache_enabled'] ?? false),
    'xdebug' => extension_loaded('xdebug'),
    'runs' => $runs,
];

if ($asJson) {
    echo json_encode(['environment' => $environment, 'results' => $results], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), "\n";
    exit(0);
}

echo "Environment\n";
foreach ($environment as $key => $value) {
    echo sprintf("  %-26s %s\n", $key, var_export($value, true));
}
echo "\n", sprintf("%-46s %8s %10s %8s\n", 'Scenario', 'Queries', 'Median ms', 'Max ms');
echo str_repeat('-', 76), "\n";
foreach ($results as $row) {
    if (isset($row['error'])) {
        echo sprintf("%-46s ERROR: %s\n", $row['scenario'], $row['error']);

        continue;
    }
    echo sprintf("%-46s %8d %10.1f %8.1f\n", $row['scenario'], $row['queries'], $row['median_ms'], $row['max_ms']);
    if ($showSql) {
        foreach ($row['sql'] as $sql) {
            echo '      ', $sql, "\n";
        }
    }
}
