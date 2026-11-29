<?php

namespace App\Livewire\Orders;

use App\Models\AlcoholicDrink;
use App\Models\Order;
use Livewire\Attributes\On;
use Livewire\Component;

class CategorySum extends Component
{
    public float $packageSum = 0;

    public float $drinksSum = 0;

    public float $bakerySum = 0;

    public function summarizePackages()
    {
        $this->packageSum = 0;
        $ordersWithPackages = Order::whereNotNull('package')->get();
        foreach ($ordersWithPackages as $order) {
            $this->packageSum += $order->amount * $order->package;
        }
    }

    public function summarizeDrinks()
    {
        $this->drinksSum = 0;
        $ordersWithPackages = Order::whereIn('category', [3, AlcoholicDrink::ORDER_CATEGORY])->get();
        foreach ($ordersWithPackages as $order) {
            $this->drinksSum += $order->amount * $order->order_price;
        }
    }

    public function summarizeBakery()
    {
        $this->bakerySum = 0;
        $ordersWithPackages = Order::whereNotIn('category', [3, AlcoholicDrink::ORDER_CATEGORY])->get();
        foreach ($ordersWithPackages as $order) {
            $this->bakerySum += $order->amount * $order->order_price;
        }
    }

    #[On('change-order')]
    public function updateSums(): void
    {
        $this->summarizePackages();
        $this->summarizeDrinks();
        $this->summarizeBakery();
    }

    public function mount(): void
    {
        $this->updateSums();
    }

    public function render()
    {
        return view('livewire.orders.category-sum');
    }
}
