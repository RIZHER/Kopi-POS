<?php
namespace App\Repositories\Transaction;

interface TransactionRepositoryInterface
{
    /*
        Buat list fungsi apa saja yang akan digunakan pada repository ini pada bagian interface,
        nanti logic ke db dibuat pada implement
    */
    public function createTransaction(array $data);
    public function createDetail(array $data);
    public function getTodaySales();
    public function getTodayTransactionCount();
    public function getRecentTransactions($limit);
}
