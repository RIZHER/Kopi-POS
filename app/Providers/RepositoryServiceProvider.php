<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

// Import Class Auth
use App\Repositories\Auth\AuthRepositoryInterface;
use App\Repositories\Auth\AuthRepositoryImplement;
use App\Services\Auth\AuthServiceInterface;
use App\Services\Auth\AuthServiceImplement;

// Import Class User
use App\Repositories\User\UserRepositoryInterface;
use App\Repositories\User\UserRepositoryImplement;
use App\Services\User\UserServiceInterface;
use App\Services\User\UserServiceImplement;

// Import Class Product
use App\Repositories\Product\ProductRepositoryInterface;
use App\Repositories\Product\ProductRepositoryImplement;
use App\Services\Product\ProductServiceInterface;
use App\Services\Product\ProductServiceImplement;

// Import Class Transaction
use App\Repositories\Transaction\TransactionRepositoryInterface;
use App\Repositories\Transaction\TransactionRepositoryImplement;
use App\Services\Transaction\TransactionServiceInterface;
use App\Services\Transaction\TransactionServiceImplement;

class RepositoryServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // Binding Auth Repository
        $this->app->bind(
            AuthRepositoryInterface::class,
            AuthRepositoryImplement::class
        );

        // Binding Auth Service
        $this->app->bind(
            AuthServiceInterface::class,
            AuthServiceImplement::class
        );

        // Binding User Repository
        $this->app->bind(
            UserRepositoryInterface::class,
            UserRepositoryImplement::class
        );

        // Binding User Service
        $this->app->bind(
            UserServiceInterface::class,
            UserServiceImplement::class
        );

        // Binding Product Repository
        $this->app->bind(
            ProductRepositoryInterface::class,
            ProductRepositoryImplement::class
        );

        // Binding Prduct Service
        $this->app->bind(
            ProductServiceInterface::class,
            ProductServiceImplement::class
        );

        // Binding Transaction Repository
        $this->app->bind(
            TransactionRepositoryInterface::class,
            TransactionRepositoryImplement::class
        );

        // Binding Transaction Service
        $this->app->bind(
            TransactionServiceInterface::class,
            TransactionServiceImplement::class
        );
    }

    public function boot(): void
    {
        //
    }
}
