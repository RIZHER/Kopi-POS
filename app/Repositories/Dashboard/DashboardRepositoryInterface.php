<?php

namespace App\Repositories\Dashboard;

interface DashboardRepositoryInterface
{
    public function getTotalSalesToday();
    public function getTotalTransactionsToday();
    public function getTotalProducts();
    public function getRecentTransactions($limit = 5);
}
