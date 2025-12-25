<?php

namespace App\Services\Auth;

use App\Repositories\Auth\AuthRepositoryInterface;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Exception;

class AuthServiceImplement implements AuthServiceInterface
{
    /*
        Pada bagian implement ini kita akan membuat logic dari setiap fungsi
        yang sudah kita buat pada interface tadi
    */

    protected $authRepository;

    // Inject Repository Interface (Bukan Class Implementasinya langsung)
    public function __construct(AuthRepositoryInterface $authRepository)
    {
        $this->authRepository = $authRepository;
    }

    public function loginProcess(array $credentials)
    {
        // Ambil data user dari Repository
        $user = $this->authRepository->getUserByEmail($credentials['email']);

        // Cek User
        if (!$user) {
            throw new Exception("Email tidak ditemukan.");
        }

        // Cek Password
        // Karena $user adalah object stdClass (hasil DB::table), akses pakai panah ->
        if (!Hash::check($credentials['password'], $user->password)) {
            throw new Exception("Password salah.");
        }

        // Login Session
        // Gunakan loginUsingId karena kita tidak punya Model User instance
        Auth::loginUsingId($user->id);

        return [
            'status' => true,
            'message' => 'Login Berhasil',
            'user' => $user
        ];
    }
}
