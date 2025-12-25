<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Services\Product\Item\ProductServiceInterface;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ProductController extends Controller
{
    protected $productService;

    public function __construct(ProductServiceInterface $productService)
    {
        $this->productService = $productService;
    }

    /**
     * Menampilkan daftar produk dengan filter dan pagination.
     */
    public function index(Request $request)
    {
        return Inertia::render('Product/Item/Index', [
            'products' => $this->productService->getProductList(
                $request->per_page ?? 100,
                $request->search,
                $request->category
            ),
            // Data pendukung untuk dropdown di Modal Add/Edit
            'categories' => DB::table('categories')->select('id', 'name')->get(),
            'units' => DB::table('units')->select('id', 'name')->get(),
            'filters' => $request->only(['search', 'category', 'per_page']),
        ]);
    }

    /**
     * Menyimpan produk baru.
     */
    public function store(Request $request)
    {
        $request->validate([
            'category_id'   => 'required|exists:categories,id',
            'unit_id'       => 'required|exists:units,id',
            'name'          => 'required|string|max:255',
            'barcode'       => 'nullable|string|unique:products,barcode',
            'cost_price'    => 'required|numeric|min:0',
            'price'         => 'required|numeric|min:0',
            'stock'         => 'required|integer|min:0',
            'minimum_stock' => 'required|integer|min:0',
            'image'         => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        try {
            $data = $request->all();

            // Logika upload gambar (jika ada)
            if ($request->hasFile('image')) {
                $data['image'] = $request->file('image')->store('products', 'public');
            }

            $this->productService->storeProduct($data);

            return redirect()->back()->with('message', 'Produk berhasil ditambahkan');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors(['error' => 'Gagal menambah produk: ' . $e->getMessage()]);
        }
    }

    /**
     * Memperbarui data produk.
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'category_id'   => 'required|exists:categories,id',
            'unit_id'       => 'required|exists:units,id',
            'name'          => 'required|string|max:255',
            'barcode'       => 'nullable|string|unique:products,barcode,' . $id,
            'cost_price'    => 'required|numeric|min:0',
            'price'         => 'required|numeric|min:0',
            'stock'         => 'required|integer|min:0',
            'minimum_stock' => 'required|integer|min:0',
            'image'         => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        try {
            $data = $request->all();

            // Update gambar jika ada file baru
            if ($request->hasFile('image')) {
                $data['image'] = $request->file('image')->store('products', 'public');
            } else {
                unset($data['image']); // Jangan timpa kolom image jika tidak upload baru
            }

            $this->productService->updateProduct($id, $data);

            return redirect()->back()->with('message', 'Produk berhasil diperbarui');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors(['error' => 'Gagal memperbarui produk: ' . $e->getMessage()]);
        }
    }

    /**
     * Menghapus produk.
     */
    public function destroy($id)
    {
        try {
            $this->productService->destroyProduct($id);
            return redirect()->back()->with('message', 'Produk berhasil dihapus');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors(['error' => 'Gagal menghapus produk: ' . $e->getMessage()]);
        }
    }
}
