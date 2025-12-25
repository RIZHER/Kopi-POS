<?php
namespace App\Repositories\Transaction;

use Illuminate\Support\Facades\DB;

class TransactionRepositoryImplement implements TransactionRepositoryInterface
{
    // Buatkan sebuah variable untuk menampung nama tabel agar mudah jika terjadi pergantian nama suatu saat nant
    protected $table1 = 'transactions';
    protected $table2 = 'transaction_details';

    // Fungsi untuk membuat data transaksi di db
    public function createTransaction(array $data)
    {
        $id = DB::table($this->table1)->insertGetId($data);
        return $id;
    }

    // Fungsi untuk membuat
    public function createDetail(array $data)
    {
        DB::table($this->table2)->insert($data);
    }
}
