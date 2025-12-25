<?php

namespace App\Services\Product\Stock;

use App\Repositories\Product\Stock\StockRepositoryInterface;
use App\Repositories\Product\Item\ProductRepositoryInterface;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Exception;

class StockServiceImplement implements StockServiceInterface
{
    protected $stockRepo;
    protected $productRepo;

    public function __construct(
        StockRepositoryInterface $stockRepo,
        ProductRepositoryInterface $productRepo
    ) {
        $this->stockRepo = $stockRepo;
        $this->productRepo = $productRepo;
    }

    public function adjustStock($productId, $amount, $type, $note = null)
    {
        $product = $this->productRepo->find($productId);
        if (!$product) {
            throw new Exception("Produk tidak ditemukan.");
        }

        $newStock = ($type == 'in')
            ? ($product->stock + $amount)
            : ($product->stock - $amount);

        if ($newStock < 0) {
            throw new Exception("Stok tidak mencukupi untuk melakukan pengeluaran.");
        }

        return DB::transaction(function () use ($productId, $newStock, $amount, $type, $note) {
            $this->stockRepo->updateProductStock($productId, $newStock);

            return $this->stockRepo->logMutation([
                'product_id' => $productId,
                'user_id'    => Auth::id(),
                'amount'     => $amount,
                'type'       => $type,
                'note'       => $note
            ]);
        });
    }

    public function getStockHistoryByProduct($productId)
    {
        return $this->stockRepo->getStockHistory($productId);
    }
}
