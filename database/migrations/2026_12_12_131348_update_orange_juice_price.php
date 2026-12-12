<?php

use App\Models\Drink;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Orange juice ("Gaivieji gėrimai" #1) costs 3,00 € from December 2026.
     */
    public function up(): void
    {
        Drink::where('name', 'Apelsinų sultys')->update(['price' => 3.00]);
    }

    public function down(): void
    {
        // Data backfill only.
    }
};
