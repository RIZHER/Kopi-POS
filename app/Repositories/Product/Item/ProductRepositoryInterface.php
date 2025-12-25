<?php

namespace App\Repositories\Product\Item;

interface ProductRepositoryInterface
{
    public function getAll($perPage, $search, $category);
    public function create(array $data);
    public function find($id);
    public function update($id, array $data);
    public function delete($id);
}
