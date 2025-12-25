<?php
namespace App\Services\Transaction;

use App\Repositories\Transaction\TransactionRepositoryInterface;
use App\Repositories\Product\ProductRepositoryInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Exception;

class TransactionServiceImplement implements TransactionServiceInterface
{
    /*
        Pada bagian implement ini kita akan membuat logic dari setiap fungsi
        yang sudah kita buat pada interface tadi
    */

    protected $transactionRepo;
    protected $productRepo;

    // Inject Repository Interface (Bukan Class Implementasinya langsung)
    public function __construct(
        TransactionRepositoryInterface $transactionRepo,
        ProductRepositoryInterface $productRepo
    ) {
        $this->transactionRepo = $transactionRepo;
        $this->productRepo = $productRepo; // Kita butuh ini untuk potong stok
    }

    public function saveTransaction(array $data, array $items)
    {
        // Gunakan DB Transaction agar jika error, data tidak masuk setengah-setengah
        return DB::transaction(function () use ($data, $items) {

            // 1. Generate Invoice: INV-TAHUNBULANTANGGAL-DETIK (Simple Unique)
            $invoice = 'INV-' . date('YmdHis');

            // 2. Simpan Header Transaksi
            $transactionId = $this->transactionRepo->createTransaction([
                'invoice_code' => $invoice,
                'user_id' => Auth::id(),
                'total_price' => $data['total_price'],
                'pay_amount' => $data['pay_amount'],
                'change_amount' => $data['change_amount'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            // 3. Loop Barang Belanjaan
            foreach ($items as $item) {
                // Simpan Detail
                $this->transactionRepo->createDetail([
                    'transaction_id' => $transactionId,
                    'product_id' => $item['id'],
                    'qty' => $item['qty'],
                    'price' => $item['price'],
                    'subtotal' => $item['qty'] * $item['price'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // 4. POTONG STOK
                $this->productRepo->decreaseStock($item['id'], $item['qty']);
            }

            return $invoice;
        });
    }
}
