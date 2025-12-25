<?php

namespace App\Services\Product\Item;

interface ProductServiceInterface
{
    public function getProductList($perPage, $search, $category);
    public function storeProduct(array $data);
    public function updateProduct($id, array $data);
    public function destroyProduct($id);
}
