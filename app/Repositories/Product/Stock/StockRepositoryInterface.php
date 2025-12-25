<?php

namespace App\Repositories\Product\Stock;

interface StockRepositoryInterface
{
    public function updateProductStock($productId, $newStock);
    public function logMutation(array $data);
    public function getStockHistory($productId);
}
