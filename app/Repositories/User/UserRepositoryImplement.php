<?php

namespace App\Repositories\User;

use Illuminate\Support\Facades\DB;

class UserRepositoryImplement implements UserRepositoryInterface
{
    /*
        Pada bagian implement ini kita akan membuat logic dari setiap fungsi
        yang sudah kita buat pada interface tadi
    */

    // Buatkan sebuah variable untuk menampung nama tabel agar mudah jika terjadi pergantian nama suatu saat nanti
    protected $table = 'users';

    // Fungsi untuk mengambil semua data user dari db
    public function getAll($perPage = 10, $search = null)
    {
        $query = DB::table($this->table);

        // tambahkan logic untuk searching suatu saat nanti
        if ($search) {
            $query->where('name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%");
        }

        return $query->orderBy('id', 'asc')->paginate($perPage)->onEachSide(1)->withQueryString();
    }

    // Fungsi untuk mengambil user dengan id tertentu dari db
    public function getById($id)
    {
        return DB::table($this->table)->where('id', $id)->first();
    }

    // Fungsi untuk menambahkan user baru ke db
    public function create(array $data)
    {
        // Insert dan kembalikan ID baru (agar bisa di-return jika perlu)
        $id = DB::table($this->table)->insertGetId($data);
        return $this->getById($id);
    }

    // Fungsi untuk update data user ke db
    public function update($id, array $data)
    {
        return DB::table($this->table)->where('id', $id)->update($data);
    }

    // Fungsi untuk menghapus user dari db
    public function delete($id)
    {
        return DB::table($this->table)->where('id', $id)->delete();
    }
}
