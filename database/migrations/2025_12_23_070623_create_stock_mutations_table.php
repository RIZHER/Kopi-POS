<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('stock_mutations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained('products')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users'); // Siapa yang input
            $table->integer('amount'); // Jumlah masuk (+10) atau keluar (-5)
            $table->enum('type', ['in', 'out', 'adjustment']); // Jenis perubahan
            $table->string('note')->nullable(); // Alasan: "Barang Datang" atau "Kopi Tumpah"
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('stock_mutations');
    }
};
