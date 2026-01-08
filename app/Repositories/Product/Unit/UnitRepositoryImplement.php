<?php

namespace App\Repositories\Product\Unit;

use Illuminate\Support\Facades\DB;

class UnitRepositoryImplement implements UnitRepositoryInterface
{
    // Buatkan sebuah variable untuk menampung nama tabel agar mudah jika terjadi pergantian nama suatu saat nanti
    protected $table = 'units';

    // Fungsi untuk mengambil semua data units dari db
    public function getAll($perPage = 10, $search = null)
    {
        $query = DB::table($this->table)
            ->when($search, function ($query, $search) {
                $query->where('name', 'like', "%{$search}%");
            });

        return $query->orderBy('id', 'desc')->paginate($perPage)->onEachSide(1)->withQueryString();
    }

    // Fungsi mengambil semua data units tanpa paginate
    public function getAllWithoutPagination()
    {
        return DB::table($this->table)->orderBy('name', 'asc')->get();
    }

    // Fungsi untuk menambahkan data ke dalam databse
    public function create(array $data)
    {
        return DB::table($this->table)->insert($data);
    }

    // Fungsi untuk mencari data dengan id
    public function find($id)
    {
        return DB::table($this->table)->where('id', $id)->first();
    }

    // Fungsi untuk melakuka update data
    public function update($id, array $data)
    {
        return DB::table($this->table)->where('id', $id)->update($data);
    }

    // Fungsi untuk menghapus data
    public function delete($id)
    {
        return DB::table($this->table)->where('id', $id)->delete();
    }
}
