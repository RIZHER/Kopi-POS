<?php

namespace App\Services\Product\Category;

interface CategoryServiceInterface
{
    public function getCategoryList($perPage);
    public function getCategoryById($id);
    public function storeCategory(array $data);
    public function updateCategory($id, array $data);
    public function destroyCategory($id);
}
