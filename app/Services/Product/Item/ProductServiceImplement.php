<?php

namespace App\Services\Product\Item;

use App\Repositories\Product\Item\ProductRepositoryInterface;
use Exception;

class ProductServiceImplement implements ProductServiceInterface
{
    protected $productRepo;

    public function __construct(ProductRepositoryInterface $productRepo)
    {
        $this->productRepo = $productRepo;
    }

    public function getProductList($perPage = 10, $search = null, $category = null)
    {
        return $this->productRepo->getAll($perPage, $search, $category);
    }

    public function storeProduct(array $data)
    {
        $data['created_at'] = now();
        $data['updated_at'] = now();
        // Logika upload gambar bisa ditambahkan di sini nanti
        return $this->productRepo->create($data);
    }

    public function updateProduct($id, array $data)
    {
        $data['updated_at'] = now();
        return $this->productRepo->update($id, $data);
    }

    public function destroyProduct($id)
    {
        return $this->productRepo->delete($id);
    }
}
