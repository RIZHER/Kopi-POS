<?php

namespace App\Repositories\Product\Stock;

use Illuminate\Support\Facades\DB;

class StockRepositoryImplement implements StockRepositoryInterface
{
    public function updateProductStock($productId, $newStock)
    {
        return DB::table('products')->where('id', $productId)->update([
            'stock' => $newStock,
            'updated_at' => now()
        ]);
    }

    public function logMutation(array $data)
    {
        $data['created_at'] = now();
        $data['updated_at'] = now();
        return DB::table('stock_mutations')->insert($data);
    }

    public function getStockHistory($productId)
    {
        return DB::table('stock_mutations')
            ->join('users', 'stock_mutations.user_id', '=', 'users.id')
            ->select('stock_mutations.*', 'users.name as user_name')
            ->where('product_id', $productId)
            ->orderBy('created_at', 'desc')
            ->get();
    }
}
