<?php

namespace App\Repositories\Auth;

interface AuthRepositoryInterface
{
    /*
        Buat list fungsi apa saja yang akan digunakan pada repository ini pada bagian interface,
        nanti logic ke db dibuat pada implement
    */
    public function getUserByEmail(string $email);
}
