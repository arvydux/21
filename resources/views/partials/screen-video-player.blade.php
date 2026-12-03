{{--
    Advert videos on the customer pickup screen. Lives outside the Livewire component so the 5s poll
    never touches it. Each video is downloaded once into the browser cache and played from there,
    so a running advert sends no requests to the till's single-threaded server.
--}}
<div id="screen-video-player" data-screen-video-player data-config-url="{{ route('orders.screen-videos') }}"
     style="position: fixed; inset: 0; z-index: 9999; display: none; background: #000;"></div>

<script>
    (() => {
        const root = document.getElementById('screen-video-player');
        const configUrl = root.dataset.configUrl;
        const cacheName = 'orders-screen-videos-v1';
        const nextIndexKey = 'orders-screen-videos-next-index';
        const memoryBlobs = new Map();
        let config = { enabled: false, interval_minutes: 10, videos: [] };
        let timer = null;

        const readNextIndex = () => {
            try { return parseInt(localStorage.getItem(nextIndexKey), 10) || 0; } catch { return 0; }
        };
        const writeNextIndex = (index) => {
            try { localStorage.setItem(nextIndexKey, String(index)); } catch {}
        };

        async function loadConfig() {
            try {
                const response = await fetch(configUrl, { cache: 'no-store', headers: { Accept: 'application/json' } });
                if (response.ok) config = await response.json();
            } catch {}
        }

        async function openCache() {
            try { return 'caches' in window ? await caches.open(cacheName) : null; } catch { return null; }
        }

        async function blobFor(url) {
            const cache = await openCache();
            try {
                if (cache) {
                    let response = await cache.match(url);
                    if (!response) {
                        const fresh = await fetch(url);
                        if (!fresh.ok) return null;
                        await cache.put(url, fresh.clone());
                        response = fresh;
                    }
                    return await response.blob();
                }
                if (!memoryBlobs.has(url)) {
                    const fresh = await fetch(url);
                    if (!fresh.ok) return null;
                    memoryBlobs.set(url, await fresh.blob());
                }
                return memoryBlobs.get(url);
            } catch {
                return null;
            }
        }

        async function forgetRemovedVideos() {
            const wanted = new Set(config.videos.map((video) => new URL(video.url, location.href).href));
            for (const url of memoryBlobs.keys()) {
                if (!wanted.has(new URL(url, location.href).href)) memoryBlobs.delete(url);
            }
            const cache = await openCache();
            if (!cache) return;
            for (const request of await cache.keys()) {
                if (!wanted.has(request.url)) await cache.delete(request);
            }
        }

        async function downloadAll() {
            for (const video of config.videos) await blobFor(video.url);
        }

        function schedule() {
            clearTimeout(timer);
            timer = setTimeout(playNext, Math.max(1, Number(config.interval_minutes) || 10) * 60 * 1000);
        }

        async function playNext() {
            await loadConfig();
            await forgetRemovedVideos();

            if (!config.enabled || config.videos.length === 0) return schedule();

            const index = readNextIndex() % config.videos.length;
            writeNextIndex(index + 1);

            const blob = await blobFor(config.videos[index].url);
            if (!blob) return schedule();

            const source = URL.createObjectURL(blob);
            const video = document.createElement('video');
            video.muted = true;
            video.playsInline = true;
            video.style.cssText = 'width: 100%; height: 100%; object-fit: contain;';

            let finished = false;
            let guard = setTimeout(finish, 10 * 60 * 1000);

            function finish() {
                if (finished) return;
                finished = true;
                clearTimeout(guard);
                video.pause();
                video.removeAttribute('src');
                video.load();
                video.remove();
                URL.revokeObjectURL(source);
                root.style.display = 'none';
                schedule();
            }

            video.addEventListener('ended', finish);
            video.addEventListener('error', finish);
            video.addEventListener('loadedmetadata', () => {
                if (!Number.isFinite(video.duration)) return;
                clearTimeout(guard);
                guard = setTimeout(finish, (video.duration + 5) * 1000);
            });

            video.src = source;
            root.appendChild(video);
            root.style.display = 'block';
            video.play().catch(finish);
        }

        loadConfig().then(async () => {
            schedule();
            await forgetRemovedVideos();
            await downloadAll();
        });
    })();
</script>
