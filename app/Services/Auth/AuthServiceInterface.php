<?php

namespace App\Services\Auth;

interface AuthServiceInterface
{
    /*
        Buat list fungsi apa saja yang akan digunakan pada repository ini pada bagian interface,
        nanti logic ke db dibuat pada implement
    */
    public function loginProcess(array $credentials);
}
