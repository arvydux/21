<?php

use App\Http\Controllers\AdVideosController;
use App\Models\AdVideo;
use Illuminate\Database\Eloquent\Collection;
use Livewire\Attributes\Computed;
use Livewire\Volt\Component;

new class extends Component {
    public bool $enabled = true;

    public ?int $intervalMinutes = AdVideo::DEFAULT_INTERVAL_MINUTES;

    public function mount(): void
    {
        $this->enabled = AdVideo::isEnabled();
        $this->intervalMinutes = AdVideo::intervalMinutes();
    }

    public function updatedEnabled(): void
    {
        cache()->forever(AdVideo::ENABLED_CACHE_KEY, $this->enabled);
    }

    public function updatedIntervalMinutes(): void
    {
        $this->validate(
            ['intervalMinutes' => ['required', 'integer', 'between:'.AdVideo::MIN_INTERVAL_MINUTES.','.AdVideo::MAX_INTERVAL_MINUTES]],
            ['intervalMinutes.*' => 'Įveskite nuo '.AdVideo::MIN_INTERVAL_MINUTES.' iki '.AdVideo::MAX_INTERVAL_MINUTES.' minučių.'],
        );

        cache()->forever(AdVideo::INTERVAL_CACHE_KEY, $this->intervalMinutes);
    }

    /**
     * @return Collection<int, AdVideo>
     */
    #[Computed]
    public function videos(): Collection
    {
        return AdVideo::query()->ordered()->get();
    }

    public function move(int $videoId, int $direction): void
    {
        $videos = $this->videos()->values();
        $index = $videos->search(fn (AdVideo $video): bool => $video->id === $videoId);
        $target = $index === false ? null : $index + ($direction < 0 ? -1 : 1);

        if ($target === null || $target < 0 || $target >= $videos->count()) {
            return;
        }

        $ordered = $videos->all();
        [$ordered[$index], $ordered[$target]] = [$ordered[$target], $ordered[$index]];

        foreach ($ordered as $position => $video) {
            $video->update(['position' => $position]);
        }

        unset($this->videos);
    }

    public function toggle(int $videoId): void
    {
        $video = AdVideo::query()->find($videoId);
        $video?->update(['is_active' => ! $video->is_active]);

        unset($this->videos);
    }

    public function delete(int $videoId): void
    {
        AdVideo::query()->find($videoId)?->delete();

        unset($this->videos);
    }

    public function uploaded(): void
    {
        unset($this->videos);
    }
}; ?>

<div class="flex flex-col gap-6">
    <script>
        window.screenVideoPosters ??= {
            queue: Promise.resolve(),
            tried: new Set(),

            /**
             * Looks at a few moments of the video and keeps the most detailed frame,
             * so an intro on a plain background does not become the preview.
             */
            capture(source) {
                return new Promise((resolve) => {
                    const video = document.createElement('video');
                    const width = 320;
                    let canvas = null;
                    let best = { score: -1, blob: null };
                    let moments = [];
                    let finished = false;

                    const finish = () => {
                        if (finished) return;
                        finished = true;
                        video.removeAttribute('src');
                        video.load();
                        if (best.blob || !canvas) return resolve(best.blob);
                        canvas.toBlob(resolve, 'image/jpeg', 0.8);
                    };
                    const detail = (context) => {
                        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
                        let sum = 0, squares = 0, count = 0;
                        for (let i = 0; i < data.length; i += 16) {
                            const light = data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11;
                            sum += light; squares += light * light; count++;
                        }
                        const mean = sum / count;
                        return squares / count - mean * mean;
                    };
                    const next = () => moments.length ? (video.currentTime = moments.shift()) : finish();

                    video.muted = true;
                    video.playsInline = true;
                    video.preload = 'auto';
                    video.onloadeddata = () => {
                        const duration = video.duration;
                        moments = Number.isFinite(duration) && duration > 0
                            ? [0.15, 0.35, 0.55].map((share) => duration * share)
                            : [0.5, 2, 4];
                        canvas = document.createElement('canvas');
                        canvas.width = width;
                        canvas.height = Math.round(width * (video.videoHeight / video.videoWidth || 9 / 16));
                        next();
                    };
                    video.onseeked = () => {
                        const context = canvas.getContext('2d', { willReadFrequently: true });
                        context.drawImage(video, 0, 0, canvas.width, canvas.height);
                        const score = detail(context);
                        if (score <= best.score) return next();
                        canvas.toBlob((blob) => {
                            best = { score, blob };
                            next();
                        }, 'image/jpeg', 0.8);
                    };
                    video.onerror = () => finish();
                    setTimeout(finish, 30000);
                    video.src = source;
                });
            },

            async send(posterUrl, blob) {
                if (!blob) return false;
                const body = new FormData();
                body.append('poster', blob, 'poster.jpg');
                const response = await fetch(posterUrl, { method: 'POST', body, headers: { Accept: 'application/json' } });
                return response.ok;
            },

            /**
             * The till's server ignores Range requests, so a video streamed from it cannot be seeked.
             * A local copy can, which both the preview frame and the in-place player need.
             */
            async localCopy(videoUrl) {
                const response = await fetch(videoUrl);
                if (!response.ok) throw new Error('Nepavyko atsisiųsti vaizdo įrašo.');
                return URL.createObjectURL(await response.blob());
            },

            ensure(videoUrl, posterUrl) {
                if (this.tried.has(posterUrl)) return Promise.resolve(false);
                this.tried.add(posterUrl);
                this.queue = this.queue
                    .then(async () => {
                        const source = await this.localCopy(videoUrl);
                        try {
                            return await this.send(posterUrl, await this.capture(source));
                        } finally {
                            URL.revokeObjectURL(source);
                        }
                    })
                    .catch(() => false);
                return this.queue;
            },
        };

        window.adVideoUploader ??= ({ url, posterUrlTemplate, chunkBytes, maxBytes }) => ({
            busy: false,
            progress: 0,
            warnings: [],
            error: '',

            async pick(file) {
                this.$refs.file.value = '';
                if (!file) return;
                this.warnings = [];
                this.error = '';

                if (file.size > maxBytes) {
                    this.error = `Failas per didelis, daugiausia ${Math.round(maxBytes / 1024 / 1024)} MB.`;
                    return;
                }

                const info = await this.inspect(file);
                if (!info) {
                    this.error = 'Naršyklė negali paleisti šio failo. Konvertuokite jį į MP4 (H.264).';
                    return;
                }
                if (info.height > 1080) {
                    this.warnings.push(`Raiška ${info.width}×${info.height} per didelė silpnam kompiuteriui, geriau 720p arba 1080p.`);
                }
                const megabitsPerSecond = info.duration > 0 ? file.size * 8 / info.duration / 1e6 : 0;
                if (megabitsPerSecond > 8) {
                    this.warnings.push(`Didelis bitų srautas (${megabitsPerSecond.toFixed(1)} Mb/s), vaizdas gali strigti. Geriau iki 5 Mb/s.`);
                }

                await this.upload(file);
            },

            inspect(file) {
                return new Promise((resolve) => {
                    const video = document.createElement('video');
                    const source = URL.createObjectURL(file);
                    const done = (result) => { URL.revokeObjectURL(source); video.removeAttribute('src'); resolve(result); };
                    video.preload = 'metadata';
                    video.muted = true;
                    video.onloadedmetadata = () => done(video.videoWidth > 0
                        ? { width: video.videoWidth, height: video.videoHeight, duration: video.duration }
                        : null);
                    video.onerror = () => done(null);
                    video.src = source;
                });
            },

            async upload(file) {
                this.busy = true;
                this.progress = 0;
                const uploadId = crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (c ^ Math.random() * 16 >> c / 4).toString(16));
                const totalChunks = Math.max(1, Math.ceil(file.size / chunkBytes));

                try {
                    for (let index = 0; index < totalChunks; index++) {
                        const body = new FormData();
                        body.append('upload_id', uploadId);
                        body.append('file_name', file.name);
                        body.append('chunk_index', index);
                        body.append('total_chunks', totalChunks);
                        body.append('chunk', file.slice(index * chunkBytes, (index + 1) * chunkBytes), 'chunk');

                        const response = await fetch(url, { method: 'POST', body, headers: { Accept: 'application/json' } });
                        const data = await response.json().catch(() => ({}));
                        if (!response.ok) {
                            throw new Error(data.message || 'Nepavyko įkelti vaizdo įrašo, bandykite dar kartą.');
                        }
                        this.progress = Math.round((index + 1) / totalChunks * 100);

                        if (data.done && data.id) {
                            const localSource = URL.createObjectURL(file);
                            const poster = await window.screenVideoPosters.capture(localSource);
                            URL.revokeObjectURL(localSource);
                            await window.screenVideoPosters.send(posterUrlTemplate.replace('__ID__', data.id), poster).catch(() => false);
                        }
                    }
                    await this.$wire.uploaded();
                } catch (exception) {
                    this.error = exception.message;
                } finally {
                    this.busy = false;
                }
            },
        });
    </script>

    <div class="flex items-center justify-between">
        <div class="flex flex-col gap-1">
            <flux:heading>{{ __('Reklama klientų ekrane') }}</flux:heading>
            <div class="flex items-center gap-2">
                @if($enabled)
                    <flux:badge color="green" size="sm">Įjungta</flux:badge>
                    <flux:subheading class="text-white/70">{{ __('Vaizdo įrašai rodomi per visą ekraną') }}</flux:subheading>
                @else
                    <flux:badge color="zinc" size="sm">Išjungta</flux:badge>
                    <flux:subheading class="text-white/70">{{ __('Ekrane rodomi tik užsakymai') }}</flux:subheading>
                @endif
            </div>
        </div>
        <flux:switch wire:model.live="enabled" />
    </div>

    <flux:field>
        <flux:label>{{ __('Rodyti kas (minutės)') }}</flux:label>
        <flux:input type="number" min="{{ AdVideo::MIN_INTERVAL_MINUTES }}" max="{{ AdVideo::MAX_INTERVAL_MINUTES }}" wire:model.blur="intervalMinutes" class="max-w-32" />
        <flux:description class="text-white/70">{{ __('Po kiekvieno vaizdo įrašo laukiama tiek minučių, tada rodomas kitas iš eilės') }}</flux:description>
        <flux:error name="intervalMinutes" />
    </flux:field>

    <flux:separator variant="subtle" />

    <div class="flex flex-col gap-3">
        <div class="flex flex-col gap-1">
            <flux:heading>{{ __('Vaizdo įrašai') }}</flux:heading>
            <flux:subheading class="text-white/70">{{ __('Ekrane rodomi tik įjungti vaizdo įrašai') }}</flux:subheading>
        </div>

        <div
            x-data="{
                playing: null,
                source: null,
                loading: null,
                async toggle(id, url) {
                    const wasOpen = this.playing === id;
                    this.close();
                    if (wasOpen) return;
                    this.loading = id;
                    try {
                        this.source = await window.screenVideoPosters.localCopy(url);
                        this.playing = id;
                    } catch {} finally {
                        this.loading = null;
                    }
                },
                close() {
                    this.playing = null;
                    if (this.source) URL.revokeObjectURL(this.source);
                    this.source = null;
                },
            }"
            class="flex flex-col gap-3"
        >
            @forelse($this->videos as $video)
                <div wire:key="screen-video-{{ $video->id }}" data-screen-video data-active="{{ $video->is_active ? 'true' : 'false' }}" class="flex flex-col gap-2 rounded-lg bg-white/10 px-3 py-2 text-white">
                    <div class="flex items-center gap-3">
                        <span class="w-6 shrink-0 text-center text-sm text-white/60">{{ $loop->iteration }}</span>
                        <button
                            type="button"
                            data-screen-video-preview
                            x-on:click="toggle({{ $video->id }}, @js($video->url()))"
                            @class(['relative aspect-video w-40 shrink-0 overflow-hidden rounded-md bg-black/40 ring-1 ring-white/20 transition-opacity', 'opacity-40' => ! $video->is_active])
                            aria-label="Peržiūrėti {{ $video->original_name }}"
                        >
                            @if($video->posterUrl())
                                <img src="{{ $video->posterUrl() }}" alt="" class="size-full object-cover">
                            @else
                                <span
                                    x-init="screenVideoPosters.ensure(@js($video->url()), @js(route('settings.screen-videos.poster', $video))).then((saved) => saved && $wire.$refresh())"
                                ></span>
                            @endif
                            <span class="absolute inset-0 flex items-center justify-center bg-black/25">
                                <span x-show="playing !== {{ $video->id }} && loading !== {{ $video->id }}"><flux:icon.play variant="solid" class="size-8 drop-shadow" /></span>
                                <span x-show="loading === {{ $video->id }}" style="display: none"><flux:icon.arrow-path class="size-8 animate-spin drop-shadow" /></span>
                                <span x-show="playing === {{ $video->id }}" style="display: none"><flux:icon.x-mark class="size-8 drop-shadow" /></span>
                            </span>
                        </button>
                        <div @class(['flex min-w-0 flex-1 flex-col transition-opacity', 'opacity-40' => ! $video->is_active])>
                            <span class="line-clamp-2 text-sm [overflow-wrap:anywhere] font-medium" title="{{ $video->original_name }}">{{ $video->original_name }}</span>
                            <span class="text-xs text-white/60">{{ number_format($video->size / 1024 / 1024, 1) }} MB</span>
                        </div>
                        <flux:switch :checked="$video->is_active" wire:click="toggle({{ $video->id }})" aria-label="Rodyti {{ $video->original_name }}" />
                        <flux:button size="sm" variant="ghost" icon="chevron-up" wire:click="move({{ $video->id }}, -1)" :disabled="$loop->first" aria-label="Aukštyn" />
                        <flux:button size="sm" variant="ghost" icon="chevron-down" wire:click="move({{ $video->id }}, 1)" :disabled="$loop->last" aria-label="Žemyn" />
                        <flux:button size="sm" variant="ghost" icon="trash" wire:click="delete({{ $video->id }})" wire:confirm="Ištrinti {{ $video->original_name }}?" aria-label="Ištrinti" />
                    </div>
                    <template x-if="playing === {{ $video->id }}">
                        <video :src="source" controls autoplay muted playsinline data-screen-video-inline class="aspect-video w-full rounded-md bg-black"></video>
                    </template>
                </div>
            @empty
                <flux:subheading class="text-white/70">{{ __('Vaizdo įrašų dar nėra') }}</flux:subheading>
            @endforelse
        </div>

        @if($this->videos->isNotEmpty() && $this->videos->doesntContain('is_active', true))
            <p class="text-sm text-amber-300">{{ __('Visi vaizdo įrašai išjungti, ekrane reklama nerodoma') }}</p>
        @endif
    </div>

    <div
        x-data="adVideoUploader({
            url: @js(route('settings.screen-videos.chunk')),
            posterUrlTemplate: @js(route('settings.screen-videos.poster', ['adVideo' => '__ID__'])),
            chunkBytes: {{ AdVideosController::CHUNK_BYTES }},
            maxBytes: {{ AdVideo::MAX_SIZE_MB * 1024 * 1024 }},
        })"
        class="flex flex-col gap-2"
    >
        <input type="file" accept="video/mp4,video/webm,.mp4,.webm" x-ref="file" class="hidden" @change="pick($event.target.files[0])">
        <div>
            <flux:button icon="arrow-up-tray" x-on:click="$refs.file.click()" x-bind:disabled="busy">
                <span x-text="busy ? `Įkeliama… ${progress}%` : 'Įkelti vaizdo įrašą'"></span>
            </flux:button>
        </div>
        <flux:description class="text-white/70">{{ __('Geriausiai tinka MP4 (H.264), 720p arba 1080p, 30 kadrų/s, be garso') }}</flux:description>
        <template x-for="warning in warnings" :key="warning">
            <p class="text-sm text-amber-300" x-text="warning"></p>
        </template>
        <p x-show="error" x-text="error" class="text-sm text-red-300"></p>
    </div>
</div>
