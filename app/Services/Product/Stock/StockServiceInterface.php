<?php

namespace App\Services\Product\Stock;

interface StockServiceInterface
{
    public function adjustStock($productId, $amount, $type, $note = null);
    public function getStockHistoryByProduct($productId);
}
