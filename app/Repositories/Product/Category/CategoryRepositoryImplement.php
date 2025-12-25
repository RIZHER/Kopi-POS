<?php

namespace App\Repositories\Product\Category;

use Illuminate\Support\Facades\DB;

class CategoryRepositoryImplement implements CategoryRepositoryInterface
{
    protected $table = 'categories';

    public function getAll($perPage = 10)
    {
        return DB::table($this->table)
            ->orderBy('id', 'desc')
            ->paginate($perPage)
            ->withQueryString();
    }

    public function getAllWithoutPagination()
    {
        return DB::table($this->table)->orderBy('name', 'asc')->get();
    }

    public function create(array $data)
    {
        return DB::table($this->table)->insert($data);
    }

    public function find($id)
    {
        return DB::table($this->table)->where('id', $id)->first();
    }

    public function update($id, array $data)
    {
        return DB::table($this->table)->where('id', $id)->update($data);
    }

    public function delete($id)
    {
        return DB::table($this->table)->where('id', $id)->delete();
    }
}
