<?php

use Database\Seeders\CiderSeeder;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * On an existing deployment, add the Vilkmergės ROSÉ, SALDUS and CRAFT
     * spanguolių ciders (4,60 €) after the CRAFT cider in "Sidras". A fresh
     * database is left to the seeders.
     */
    public function up(): void
    {
        (new CiderSeeder)->run();
    }

    public function down(): void
    {
        // Data backfill only.
    }
};
