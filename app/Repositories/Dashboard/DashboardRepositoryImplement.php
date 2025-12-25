<?php

namespace App\Repositories\Dashboard;

use Illuminate\Support\Facades\DB;

class DashboardRepositoryImplement implements DashboardRepositoryInterface
{
    /**
     * Mengambil data user menggunakan Query Builder murni.
     * Hasilnya adalah object stdClass, bukan Model Eloquent.
     */

    // Buatkan sebuah variable untuk menampung nama tabel agar mudah jika terjadi pergantian nama suatu saat nant
    protected $tableProduct = 'products';
    protected $tableTra = 'products';
}
