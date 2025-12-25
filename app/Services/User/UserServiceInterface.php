<?php

namespace App\Services\User;

interface UserServiceInterface
{
    /*
        Buat list fungsi apa saja yang akan digunakan pada repository ini pada bagian interface,
        nanti logic ke db dibuat pada implement
    */
    public function getAllUsers();
    public function getUserById($id);
    public function createUser(array $data);
    public function updateUser($id, array $data);
    public function deleteUser($id);
}
