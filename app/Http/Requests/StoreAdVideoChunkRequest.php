<?php

namespace App\Http\Requests;

use App\Http\Controllers\AdVideosController;
use App\Models\AdVideo;
use Illuminate\Foundation\Http\FormRequest;

class StoreAdVideoChunkRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $maxChunks = (int) ceil(AdVideo::MAX_SIZE_MB * 1024 * 1024 / AdVideosController::CHUNK_BYTES);

        return [
            'upload_id' => ['required', 'uuid'],
            'file_name' => ['required', 'string', 'max:255', 'regex:/\.('.implode('|', AdVideo::EXTENSIONS).')$/i'],
            'chunk_index' => ['required', 'integer', 'min:0', 'lt:total_chunks'],
            'total_chunks' => ['required', 'integer', 'min:1', 'max:'.$maxChunks],
            'chunk' => ['required', 'file', 'max:'.(AdVideosController::CHUNK_BYTES / 1024)],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'file_name.regex' => 'Tinka tik MP4 arba WebM vaizdo įrašai.',
            'total_chunks.max' => 'Vaizdo įrašas per didelis, daugiausia '.AdVideo::MAX_SIZE_MB.' MB.',
            'chunk.*' => 'Nepavyko įkelti failo dalies, bandykite dar kartą.',
            'upload_id.*' => 'Nepavyko įkelti vaizdo įrašo, bandykite dar kartą.',
            'chunk_index.*' => 'Nepavyko įkelti vaizdo įrašo, bandykite dar kartą.',
            'total_chunks.*' => 'Nepavyko įkelti vaizdo įrašo, bandykite dar kartą.',
            'file_name.*' => 'Nepavyko įkelti vaizdo įrašo, bandykite dar kartą.',
        ];
    }
}
