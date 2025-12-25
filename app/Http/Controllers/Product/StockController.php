<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Services\Product\Item\ProductServiceInterface;
use App\Services\Product\Stock\StockServiceInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Exception;

class StockController extends Controller
{
    protected $stockService;
    protected $productService;

    public function __construct(
        StockServiceInterface $stockService,
        ProductServiceInterface $productService
    ) {
        $this->stockService = $stockService;
        $this->productService = $productService;
    }

    /**
     * Menampilkan halaman manajemen stok.
     * Menggunakan ProductService untuk mengambil daftar produk dan stoknya.
     */
    public function index(Request $request)
    {
        return Inertia::render('Product/Stock/Index', [
            'products' => $this->productService->getProductList(
                $request->per_page ?? 10,
                $request->search,
                $request->category
            ),
            'categories' => DB::table('categories')->select('id', 'name')->get(),
            'filters' => $request->only(['search', 'category', 'per_page']),
        ]);
    }

    /**
     * Memperbarui stok produk (Stock In / Stock Out).
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'amount' => 'required|numeric|min:1',
            'type'   => 'required|in:in,out',
            'note'   => 'nullable|string|max:255'
        ]);

        try {
            $this->stockService->adjustStock(
                $id,
                $request->amount,
                $request->type,
                $request->note
            );

            return redirect()->back()->with('message', 'Stok berhasil diperbarui');
        } catch (Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Mengambil riwayat mutasi stok untuk satu produk (AJAX/Inertia Partial).
     */
    public function show($id)
    {
        try {
            $history = $this->stockService->getStockHistoryByProduct($id);

            return response()->json([
                'success' => true,
                'data' => $history
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 404);
        }
    }
}
