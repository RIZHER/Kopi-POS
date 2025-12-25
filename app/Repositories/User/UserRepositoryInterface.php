<?php

namespace App\Repositories\User;

interface UserRepositoryInterface
{
    /*
        Buat list fungsi apa saja yang akan digunakan pada repository ini pada bagian interface,
        nanti logic ke db dibuat pada implement
    */
    public function getAll();
    public function getById($id);
    public function create(array $data);
    public function update($id, array $data);
    public function delete($id);
}
