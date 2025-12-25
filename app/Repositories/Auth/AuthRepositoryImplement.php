<?php

namespace App\Repositories\Auth;

use Illuminate\Support\Facades\DB;

class AuthRepositoryImplement implements AuthRepositoryInterface
{
    /**
     * Mengambil data user menggunakan Query Builder murni.
     * Hasilnya adalah object stdClass, bukan Model Eloquent.
     */

    // Buatkan sebuah variable untuk menampung nama tabel agar mudah jika terjadi pergantian nama suatu saat nant
    protected $table = 'users';

    // Fungsi untuk mengambil user dengan email tertentu dari db
    public function getUserByEmail(string $email)
    {
        return DB::table($this->table)
            ->where('email', $email)
            ->first();
    }
}
