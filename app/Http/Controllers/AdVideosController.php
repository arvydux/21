<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAdVideoChunkRequest;
use App\Http\Requests\StoreAdVideoPosterRequest;
use App\Models\AdVideo;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class AdVideosController extends Controller
{
    /**
     * Size of one upload piece. Stays under PHP's default upload_max_filesize (2 MB) on the till
     * and keeps each request short, because the till's server answers one request at a time.
     */
    public const CHUNK_BYTES = 1024 * 1024;

    private const UPLOADS_DIRECTORY = 'ad-uploads';

    /**
     * What the pickup screen needs to play the adverts.
     */
    public function index(): JsonResponse
    {
        $enabled = AdVideo::isEnabled();

        return response()->json([
            'enabled' => $enabled,
            'interval_minutes' => AdVideo::intervalMinutes(),
            'videos' => $enabled
                ? AdVideo::query()->active()->ordered()->get()->map(fn (AdVideo $video): array => [
                    'id' => $video->id,
                    'url' => $video->url(),
                ])->all()
                : [],
        ])->header('Cache-Control', 'no-store');
    }

    /**
     * Receives one piece of a video; the last piece turns the collected file into an advert.
     */
    public function storeChunk(StoreAdVideoChunkRequest $request): JsonResponse
    {
        $uploads = Storage::disk('local');
        $partPath = self::UPLOADS_DIRECTORY.'/'.$request->string('upload_id').'.part';
        $chunkIndex = $request->integer('chunk_index');

        if ($chunkIndex === 0) {
            $uploads->put($partPath, '');
        }

        if (! $uploads->exists($partPath) || $uploads->size($partPath) !== $chunkIndex * self::CHUNK_BYTES) {
            $uploads->delete($partPath);

            return response()->json(['message' => 'Įkėlimas nutrūko, pradėkite iš naujo.'], 422);
        }

        $this->append($uploads->path($partPath), $request->file('chunk')->getRealPath());

        if ($chunkIndex < $request->integer('total_chunks') - 1) {
            return response()->json(['done' => false]);
        }

        if (! $this->looksLikeVideo($uploads->path($partPath))) {
            $uploads->delete($partPath);

            return response()->json(['message' => 'Failas nėra MP4 arba WebM vaizdo įrašas.'], 422);
        }

        $originalName = $request->string('file_name')->toString();
        $fileName = Str::uuid().'.'.strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
        $stream = fopen($uploads->path($partPath), 'rb');
        Storage::disk(AdVideo::DISK)->writeStream($fileName, $stream);
        fclose($stream);

        $video = AdVideo::create([
            'file_name' => $fileName,
            'original_name' => $originalName,
            'size' => $uploads->size($partPath),
            'position' => (int) AdVideo::query()->max('position') + 1,
        ]);

        $uploads->delete($partPath);

        return response()->json(['done' => true, 'id' => $video->id]);
    }

    /**
     * Saves the still frame the settings page cut from the video, replacing an older one.
     */
    public function storePoster(StoreAdVideoPosterRequest $request, AdVideo $adVideo): JsonResponse
    {
        $disk = Storage::disk(AdVideo::DISK);
        $posterName = pathinfo($adVideo->file_name, PATHINFO_FILENAME).'-'.Str::random(6).'.jpg';
        $disk->putFileAs('', $request->file('poster'), $posterName);

        if ($adVideo->poster_name !== null) {
            $disk->delete($adVideo->poster_name);
        }

        $adVideo->timestamps = false;
        $adVideo->update(['poster_name' => $posterName]);

        return response()->json(['poster_url' => $adVideo->posterUrl()]);
    }

    private function append(string $targetPath, string $chunkPath): void
    {
        $target = fopen($targetPath, 'ab');
        $chunk = fopen($chunkPath, 'rb');
        stream_copy_to_stream($chunk, $target);
        fclose($chunk);
        fclose($target);
    }

    /**
     * MP4 files carry "ftyp" at byte 4, WebM files start with the EBML signature.
     */
    private function looksLikeVideo(string $path): bool
    {
        $header = (string) file_get_contents($path, false, null, 0, 12);

        return substr($header, 4, 4) === 'ftyp' || str_starts_with($header, "\x1A\x45\xDF\xA3");
    }
}
