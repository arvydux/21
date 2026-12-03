<div class="grid md:grid-cols-5 auto-rows-min gap-4">
    @foreach(\App\Models\Category::all() as $categoryName)
        <div wire:click="categoryButtonClicked('{{ $categoryName->component_name }}', {{ $categoryName->id }})"
             class="relative text-center shadow-md  hover:drop-shadow-2xl hover:shadow-md  hover:scale-101
            aspect-video overflow-hidden rounded-xl  bg-gray-900/20 dark:border-neutral-700
             {{ ($categoryMenuClicked === $categoryName->component_name) ? ' bg-gray-900/30  scale-93' : null }}
            ">
            <div class="flex grid content-center flex-col gap-2 h-full text-white/80 rounded-xl w-full">
                <div class="font-semibold text-lg">{{ $categoryName->name }}</div>
            </div>
        </div>
    @endforeach
        <div wire:click="categoryButtonClicked('{{ $categoryName->component_name = 'toppings' }}')"
             class="relative text-center shadow-md  hover:drop-shadow-2xl hover:shadow-md  hover:scale-101
            aspect-video overflow-hidden rounded-xl  bg-gray-900/20 dark:border-neutral-700
             {{ ($categoryMenuClicked === $categoryName->component_name) ? ' bg-gray-900/30 scale-93' : null }}
            ">
            <div class="flex grid content-center flex-col gap-2 h-full text-white/80 rounded-xl w-full">
                <div class="font-semibold text-lg">Priedai</div>
            </div>
        </div>
        <div wire:click="categoryButtonClicked('potato-toppings')"
             class="relative text-center shadow-md  hover:drop-shadow-2xl hover:shadow-md  hover:scale-101
            aspect-video overflow-hidden rounded-xl  bg-gray-900/20 dark:border-neutral-700
             {{ ($categoryMenuClicked === 'potato-toppings') ? ' bg-gray-900/30 scale-93' : null }}
            ">
            <div class="flex grid content-center flex-col gap-2 h-full text-white/80 rounded-xl w-full">
                <div class="font-semibold text-lg">Bulvinių patiekalų priedai</div>
            </div>
        </div>
        <div wire:click="categoryButtonClicked('koldunai-toppings')"
             class="relative text-center shadow-md  hover:drop-shadow-2xl hover:shadow-md  hover:scale-101
            aspect-video overflow-hidden rounded-xl  bg-gray-900/20 dark:border-neutral-700
             {{ ($categoryMenuClicked === 'koldunai-toppings') ? ' bg-gray-900/30 scale-93' : null }}
            ">
            <div class="flex grid content-center flex-col gap-2 h-full text-white/80 rounded-xl w-full">
                <div class="font-semibold text-lg">Koldūnų ir bulvyčių priedai</div>
            </div>
        </div>
        <div wire:click="categoryButtonClicked('lunch-toppings')"
             class="relative text-center shadow-md  hover:drop-shadow-2xl hover:shadow-md  hover:scale-101
            aspect-video overflow-hidden rounded-xl  bg-gray-900/20 dark:border-neutral-700
             {{ ($categoryMenuClicked === 'lunch-toppings') ? ' bg-gray-900/30 scale-93' : null }}
            ">
            <div class="flex grid content-center flex-col gap-2 h-full text-white/80 rounded-xl w-full">
                <div class="font-semibold text-lg">Pietų priedai</div>
            </div>
        </div>
</div>
