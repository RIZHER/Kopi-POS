<?php
namespace App\Services\Transaction;

interface TransactionServiceInterface
{
    /*
        Buat list fungsi apa saja yang akan digunakan pada repository ini pada bagian interface,
        nanti logic ke db dibuat pada implement
    */
    public function saveTransaction(array $data, array $items);
}
