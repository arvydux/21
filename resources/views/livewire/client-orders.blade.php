<div wire:poll.5s>
    @php
        $gaminamiOrders = \App\Models\OrderNumbers::where('is_ready', false)->get();
        $paruostiOrders = \App\Models\OrderNumbers::where('is_ready', true)->where('is_taken', false)->orderBy('updated_at', 'desc')->get();
    @endphp
    @include('livewire.client-orders.' . cache('pos_template', 'green'))
</div>
