<?php

use App\Http\Controllers\AdVideosController;
use App\Models\AdVideo;
use App\Models\OrderNumbers;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Livewire\Volt\Volt;

beforeEach(function () {
    Storage::fake(AdVideo::DISK);
    Storage::fake('local');
});

function fakeMp4Bytes(int $size): string
{
    return str_pad("\x00\x00\x00\x18ftypmp42", $size, "\x00");
}

/**
 * @return array<string, mixed>
 */
function adChunkPayload(string $uploadId, string $bytes, int $index, int $total, string $fileName = 'akcija.mp4'): array
{
    return [
        'upload_id' => $uploadId,
        'file_name' => $fileName,
        'chunk_index' => $index,
        'total_chunks' => $total,
        'chunk' => UploadedFile::fake()->createWithContent('chunk', $bytes),
    ];
}

it('puts the advert player on the pickup screen outside the polled component, with names ad blockers ignore', function () {
    $html = $this->get(route('orders'))
        ->assertSuccessful()
        ->assertSee('data-screen-video-player', false)
        ->assertSee(route('orders.screen-videos'), false)
        ->getContent();

    expect($html)->not->toMatch('/(id|data)[=-]"?ad[-_]|\/ads[\/?"]/i')
        ->and(Str::after($html, 'wire:poll.5s'))->toContain('data-screen-video-player')
        ->and(Str::before($html, 'data-screen-video-player'))->toContain('wire:poll.5s');
});

it('shows the empty board instead of a missing video when there are no orders', function () {
    cache()->forever('pos_template', 'kasa');
    expect(OrderNumbers::count())->toBe(0);

    $this->get(route('orders'))
        ->assertSuccessful()
        ->assertDontSee('5.mp4')
        ->assertSee('Šiuo metu nieko negaminame');
});

it('gives the screen the adverts in their order with the interval', function () {
    $second = AdVideo::factory()->create(['position' => 2, 'file_name' => 'b.mp4']);
    $first = AdVideo::factory()->create(['position' => 1, 'file_name' => 'a.mp4']);
    cache()->forever(AdVideo::INTERVAL_CACHE_KEY, 15);

    $response = $this->getJson(route('orders.screen-videos'));

    expect($response->headers->get('Cache-Control'))->toContain('no-store');

    $response->assertSuccessful()
        ->assertJsonPath('enabled', true)
        ->assertJsonPath('interval_minutes', 15)
        ->assertJsonPath('videos.0.id', $first->id)
        ->assertJsonPath('videos.1.id', $second->id)
        ->assertJsonPath('videos.0.url', Storage::disk(AdVideo::DISK)->url('a.mp4').'?v='.$first->updated_at->timestamp);
});

it('plays a video every ten minutes by default', function () {
    $this->getJson(route('orders.screen-videos'))
        ->assertJsonPath('enabled', true)
        ->assertJsonPath('interval_minutes', AdVideo::DEFAULT_INTERVAL_MINUTES)
        ->assertJsonPath('videos', []);

    expect(AdVideo::DEFAULT_INTERVAL_MINUTES)->toBe(10);
});

it('sends no videos while adverts are turned off', function () {
    AdVideo::factory()->create();

    Volt::test('ad-videos-settings')
        ->assertSee('Įjungta')
        ->set('enabled', false)
        ->assertSee('Išjungta');

    $this->getJson(route('orders.screen-videos'))
        ->assertJsonPath('enabled', false)
        ->assertJsonPath('videos', []);
});

it('assembles a video uploaded in pieces', function () {
    $uploadId = (string) Str::uuid();
    $bytes = fakeMp4Bytes(AdVideosController::CHUNK_BYTES + 500);
    $pieces = str_split($bytes, AdVideosController::CHUNK_BYTES);

    $this->post(route('settings.screen-videos.chunk'), adChunkPayload($uploadId, $pieces[0], 0, 2))
        ->assertSuccessful()
        ->assertJsonPath('done', false);

    expect(AdVideo::count())->toBe(0);

    $this->post(route('settings.screen-videos.chunk'), adChunkPayload($uploadId, $pieces[1], 1, 2))
        ->assertSuccessful()
        ->assertJsonPath('done', true);

    $video = AdVideo::sole();

    expect($video->original_name)->toBe('akcija.mp4')
        ->and($video->size)->toBe(strlen($bytes))
        ->and($video->file_name)->toEndWith('.mp4')
        ->and(Storage::disk(AdVideo::DISK)->get($video->file_name))->toBe($bytes)
        ->and(Storage::disk('local')->allFiles('ad-uploads'))->toBe([]);
});

it('adds new uploads to the end of the playlist', function () {
    AdVideo::factory()->create(['position' => 4]);

    $this->post(route('settings.screen-videos.chunk'), adChunkPayload((string) Str::uuid(), fakeMp4Bytes(100), 0, 1))
        ->assertSuccessful();

    expect(AdVideo::query()->ordered()->get()->last()->position)->toBe(5);
});

it('rejects a piece that arrives out of order', function () {
    $this->post(route('settings.screen-videos.chunk'), adChunkPayload((string) Str::uuid(), fakeMp4Bytes(100), 1, 2))
        ->assertUnprocessable()
        ->assertJsonPath('message', 'Įkėlimas nutrūko, pradėkite iš naujo.');

    expect(AdVideo::count())->toBe(0);
});

it('rejects files that are not videos', function () {
    $this->post(route('settings.screen-videos.chunk'), adChunkPayload((string) Str::uuid(), str_repeat('a', 100), 0, 1))
        ->assertUnprocessable();

    $this->postJson(route('settings.screen-videos.chunk'), adChunkPayload((string) Str::uuid(), fakeMp4Bytes(100), 0, 1, 'akcija.exe'))
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['file_name' => 'Tinka tik MP4 arba WebM vaizdo įrašai.']);

    expect(AdVideo::count())->toBe(0)
        ->and(Storage::disk(AdVideo::DISK)->allFiles())->toBe([]);
});

it('rejects videos above the size limit', function () {
    $tooManyChunks = (int) ceil(AdVideo::MAX_SIZE_MB * 1024 * 1024 / AdVideosController::CHUNK_BYTES) + 1;

    $this->postJson(route('settings.screen-videos.chunk'), adChunkPayload((string) Str::uuid(), fakeMp4Bytes(100), 0, $tooManyChunks))
        ->assertJsonValidationErrors('total_chunks');
});

it('remembers the interval and refuses nonsense', function () {
    Volt::test('ad-videos-settings')
        ->assertSet('intervalMinutes', 10)
        ->set('intervalMinutes', 5)
        ->assertHasNoErrors();

    expect(AdVideo::intervalMinutes())->toBe(5);

    Volt::test('ad-videos-settings')
        ->set('intervalMinutes', 0)
        ->assertHasErrors('intervalMinutes')
        ->set('intervalMinutes', null)
        ->assertHasErrors('intervalMinutes');

    expect(AdVideo::intervalMinutes())->toBe(5);
});

it('reorders the videos', function () {
    $first = AdVideo::factory()->create(['position' => 0, 'original_name' => 'pirmas.mp4']);
    $second = AdVideo::factory()->create(['position' => 1, 'original_name' => 'antras.mp4']);

    Volt::test('ad-videos-settings')
        ->assertSeeInOrder(['pirmas.mp4', 'antras.mp4'])
        ->call('move', $second->id, -1)
        ->assertSeeInOrder(['antras.mp4', 'pirmas.mp4'])
        ->call('move', $second->id, -1);

    expect(AdVideo::query()->ordered()->pluck('id')->all())->toBe([$second->id, $first->id]);
});

it('deletes a video together with its file', function () {
    Storage::disk(AdVideo::DISK)->put('a.mp4', 'video');
    $video = AdVideo::factory()->create(['file_name' => 'a.mp4', 'original_name' => 'akcija.mp4']);

    Volt::test('ad-videos-settings')
        ->assertSee('akcija.mp4')
        ->call('delete', $video->id)
        ->assertDontSee('akcija.mp4')
        ->assertSee('Vaizdo įrašų dar nėra');

    expect(AdVideo::count())->toBe(0);
    Storage::disk(AdVideo::DISK)->assertMissing('a.mp4');
});

it('shows the advert settings in their own tab', function () {
    $this->get(route('settings'))
        ->assertSuccessful()
        ->assertSee('Reklama')
        ->assertSeeLivewire('ad-videos-settings');
});

it('sends only the videos chosen for the screen', function () {
    $shown = AdVideo::factory()->create(['position' => 1]);
    AdVideo::factory()->hidden()->create(['position' => 0]);

    $this->getJson(route('orders.screen-videos'))
        ->assertJsonCount(1, 'videos')
        ->assertJsonPath('videos.0.id', $shown->id);
});

it('switches a video on and off for the screen without deleting it', function () {
    $video = AdVideo::factory()->create(['original_name' => 'akcija.mp4']);

    $component = Volt::test('ad-videos-settings')
        ->assertSeeHtml('data-active="true"')
        ->call('toggle', $video->id)
        ->assertSeeHtml('data-active="false"')
        ->assertSee('akcija.mp4')
        ->assertSee('Visi vaizdo įrašai išjungti');

    expect($video->fresh()->is_active)->toBeFalse();

    $this->getJson(route('orders.screen-videos'))->assertJsonPath('videos', []);

    $component->call('toggle', $video->id)
        ->assertSeeHtml('data-active="true"')
        ->assertDontSee('Visi vaizdo įrašai išjungti');

    expect($video->fresh()->is_active)->toBeTrue();
});

it('shows newly uploaded videos on the screen right away', function () {
    $this->post(route('settings.screen-videos.chunk'), adChunkPayload((string) Str::uuid(), fakeMp4Bytes(100), 0, 1))
        ->assertSuccessful();

    expect(AdVideo::sole()->is_active)->toBeTrue();
});

it('ignores toggling a video that no longer exists', function () {
    Volt::test('ad-videos-settings')
        ->call('toggle', 999)
        ->assertHasNoErrors();
});

it('stores the preview frame for a video and replaces an older one', function () {
    $video = AdVideo::factory()->create(['file_name' => 'akcija.mp4']);
    $versionBefore = $video->url();

    $this->post(route('settings.screen-videos.poster', $video), ['poster' => UploadedFile::fake()->image('poster.jpg', 320, 180)])
        ->assertSuccessful();

    $firstPoster = $video->fresh()->poster_name;
    Storage::disk(AdVideo::DISK)->assertExists($firstPoster);

    $this->post(route('settings.screen-videos.poster', $video), ['poster' => UploadedFile::fake()->image('poster.jpg', 320, 180)])
        ->assertSuccessful()
        ->assertJsonPath('poster_url', $video->fresh()->posterUrl());

    expect($video->fresh()->poster_name)->not->toBe($firstPoster)
        ->and($video->fresh()->url())->toBe($versionBefore);
    Storage::disk(AdVideo::DISK)->assertMissing($firstPoster);
});

it('refuses a preview that is not a jpeg picture', function () {
    $video = AdVideo::factory()->create();

    $this->postJson(route('settings.screen-videos.poster', $video), ['poster' => UploadedFile::fake()->create('poster.exe', 10)])
        ->assertJsonValidationErrors(['poster' => 'Nepavyko išsaugoti peržiūros paveikslėlio.']);

    $this->postJson(route('settings.screen-videos.poster', 999), ['poster' => UploadedFile::fake()->image('poster.jpg')])
        ->assertNotFound();

    expect($video->fresh()->poster_name)->toBeNull();
});

it('shows the preview frame and an in-place player in the list', function () {
    $withPoster = AdVideo::factory()->create(['file_name' => 'a.mp4', 'poster_name' => 'a-poster.jpg']);
    AdVideo::factory()->create(['file_name' => 'b.mp4', 'poster_name' => null]);

    Volt::test('ad-videos-settings')
        ->assertSeeHtml('src="'.$withPoster->posterUrl().'"')
        ->assertSeeHtml('screenVideoPosters.ensure(')
        ->assertSeeHtml(str_replace('/', '\/', route('settings.screen-videos.poster', AdVideo::where('file_name', 'b.mp4')->first())))
        ->assertSeeHtml('data-screen-video-inline')
        ->assertSeeHtml('toggle('.$withPoster->id.', ')
        ->assertSeeHtml(str_replace('/', '\/', Storage::disk(AdVideo::DISK)->url('a.mp4')));
});

it('deletes the preview frame together with the video', function () {
    Storage::disk(AdVideo::DISK)->put('a.mp4', 'video');
    Storage::disk(AdVideo::DISK)->put('a-poster.jpg', 'jpeg');
    $video = AdVideo::factory()->create(['file_name' => 'a.mp4', 'poster_name' => 'a-poster.jpg']);

    Volt::test('ad-videos-settings')->call('delete', $video->id);

    Storage::disk(AdVideo::DISK)->assertMissing(['a.mp4', 'a-poster.jpg']);
});
