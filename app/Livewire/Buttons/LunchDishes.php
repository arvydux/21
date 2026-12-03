<?php

namespace App\Livewire\Buttons;

use App\Models\LunchDish;
use App\Models\LunchTopping;
use App\Models\Order;
use Illuminate\View\View;
use Livewire\Attributes\On;
use Livewire\Attributes\Renderless;
use Livewire\Component;

class LunchDishes extends Component
{
    public ?int $productId = null;

    /**
     * @var list<string>
     */
    public array $toppings = [];

    public $takeaway = false;

    public ?int $subcategoryId = null;

    public bool $showAll = false;

    public function mount(?int $subcategoryId = null, bool $showAll = false): void
    {
        $this->subcategoryId = $subcategoryId;
        $this->showAll = $showAll;
    }

    public function chooseProduct(int $productId): void
    {
        $this->productId = $productId;
        $this->resetChoices();
    }

    #[On('reset-orders')]
    #[On('order-made')]
    public function refreshProducts(): void {}

    public function addOrder(): void
    {
        $product = LunchDish::find($this->productId);
        if ($product === null) {
            return;
        }

        $toppingPrices = LunchTopping::whereIn('name', $this->toppings)->pluck('price', 'name');
        $productWithPrice = [[$product->name => (float) $product->price]];
        $orderPrice = (float) $product->price;
        $toppingsWithPrices = [];

        $selectedToppings = $this->toppings;
        sort($selectedToppings);
        foreach ($selectedToppings as $topping) {
            if (! $toppingPrices->has($topping)) {
                continue;
            }
            $orderPrice += (float) $toppingPrices[$topping];
            $toppingsWithPrices[] = [$topping => (float) $toppingPrices[$topping]];
        }

        $sameOrder = Order::where('category', LunchDish::ORDER_CATEGORY)
            ->where('takeaway', (bool) $this->takeaway)
            ->get()
            ->first(fn (Order $order) => json_decode($order->name, true) == $productWithPrice
                && (json_decode($order->toppings, true) ?? []) == $toppingsWithPrices);

        if ($sameOrder) {
            $sameOrder->update(['amount' => $sameOrder->amount + 1]);
        } else {
            Order::create([
                'name' => json_encode($productWithPrice),
                'toppings' => json_encode($toppingsWithPrices),
                'takeaway' => $this->takeaway,
                'package' => $product->package,
                'for_kitchen' => (bool) $product->for_kitchen,
                'order_price' => $orderPrice,
                'category' => LunchDish::ORDER_CATEGORY,
            ]);
        }

        $this->dispatch('change-order');
        $this->resetChoices();
    }

    /**
     * Start with only the default toppings selected.
     */
    private function resetChoices(): void
    {
        $this->toppings = LunchTopping::where('show', true)
            ->where('is_default', true)
            ->pluck('name')
            ->all();
    }

    public function updateToppingLeft(int $id, ?int $left): void
    {
        LunchTopping::whereKey($id)->update(['left' => $left]);
    }

    public function toggleToppingAttention(int $id, ?int $left = null): void
    {
        $topping = LunchTopping::find($id);
        if ($topping) {
            $this->toggleAttentionOn($topping, $left);
        }
    }

    public function updateLeft(int $id, ?int $left): void
    {
        LunchDish::whereKey($id)->update(['left' => $left]);
    }

    public function toggleAttention(int $id, ?int $left = null): void
    {
        $product = LunchDish::find($id);
        if ($product) {
            $this->toggleAttentionOn($product, $left);
        }
    }

    private function toggleAttentionOn(LunchDish|LunchTopping $model, ?int $left): void
    {
        if ($model->attention) {
            $model->attention = false;
            $model->left = null;
        } else {
            $model->attention = true;
            if ($left !== null) {
                $model->left = $left;
            }
        }
        $model->save();
    }

    #[Renderless]
    public function updateOrder($list): void
    {
        foreach ($list as $item) {
            LunchDish::where('id', $item['value'])->update(['position' => $item['order']]);
        }
    }

    #[Renderless]
    public function updateToppingOrder($list): void
    {
        foreach ($list as $item) {
            LunchTopping::where('id', $item['value'])->update(['position' => $item['order']]);
        }
    }

    public function render(): View
    {
        return view('livewire.buttons.lunch-dishes', [
            'products' => LunchDish::when(! $this->showAll, fn ($query) => $query->where('subcategory_id', $this->subcategoryId))
                ->orderBy('position')
                ->get(),
            'lunchToppings' => LunchTopping::where('show', true)->orderBy('position')->get(),
            'selectedProduct' => $this->productId ? LunchDish::find($this->productId) : null,
        ]);
    }
}
