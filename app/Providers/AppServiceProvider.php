<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // Binding Category
        $this->app->bind(
            \App\Repositories\Product\Category\CategoryRepositoryInterface::class,
            \App\Repositories\Product\Category\CategoryRepositoryImplement::class
        );
        $this->app->bind(
            \App\Services\Product\Category\CategoryServiceInterface::class,
            \App\Services\Product\Category\CategoryServiceImplement::class
        );

        // Binding Unit
        $this->app->bind(
            \App\Repositories\Product\Unit\UnitRepositoryInterface::class,
            \App\Repositories\Product\Unit\UnitRepositoryImplement::class
        );
        $this->app->bind(
            \App\Services\Product\Unit\UnitServiceInterface::class,
            \App\Services\Product\Unit\UnitServiceImplement::class
        );

        // Binding Item/Product
        $this->app->bind(
            \App\Repositories\Product\Item\ProductRepositoryInterface::class,
            \App\Repositories\Product\Item\ProductRepositoryImplement::class
        );
        $this->app->bind(
            \App\Services\Product\Item\ProductServiceInterface::class,
            \App\Services\Product\Item\ProductServiceImplement::class
        );

        // Binding Stock Management
        $this->app->bind(
            \App\Repositories\Product\Stock\StockRepositoryInterface::class,
            \App\Repositories\Product\Stock\StockRepositoryImplement::class
        );
        $this->app->bind(
            \App\Services\Product\Stock\StockServiceInterface::class,
            \App\Services\Product\Stock\StockServiceImplement::class
        );
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
