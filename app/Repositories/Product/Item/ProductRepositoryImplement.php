<?php

namespace App\Repositories\Product\Item;

use Illuminate\Support\Facades\DB;

class ProductRepositoryImplement implements ProductRepositoryInterface
{
    protected $table = 'products';

    public function getAll($perPage = 10, $search = null, $category = null)
    {
        $query = DB::table($this->table)
            ->join('categories', 'products.category_id', '=', 'categories.id')
            ->join('units', 'products.unit_id', '=', 'units.id')
            ->select(
                'products.*',
                'categories.name as category_name',
                'units.name as unit_name'
            );

        if ($search) {
            $query->where(function($q) use ($search) {
                $q->where('products.name', 'like', "%{$search}%")
                ->orWhere('products.barcode', 'like', "%{$search}%")
                ->orWhere('categories.name', 'like', "%{$search}%");
            });
        }

        if ($category) {
            $query->where('products.category_id', $category);
        }

        return $query->orderBy('products.id', 'desc')
            ->paginate($perPage)
            ->withQueryString();
    }

    public function create(array $data) { return DB::table($this->table)->insert($data); }
    public function find($id) { return DB::table($this->table)->where('id', $id)->first(); }
    public function update($id, array $data) { return DB::table($this->table)->where('id', $id)->update($data); }
    public function delete($id) { return DB::table($this->table)->where('id', $id)->delete(); }
}
