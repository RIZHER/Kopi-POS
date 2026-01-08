<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Services\Product\Category\CategoryServiceInterface;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Exception;

class CategoryController extends Controller
{
    protected $categoryService;

    // Inject Service Interface
    public function __construct(CategoryServiceInterface $categoryService)
    {
        $this->categoryService = $categoryService;
    }

    /**
     * Menampilkan daftar kategori
     */
    public function index(Request $request)
    {
        $categories = $this->categoryService->getCategoryList(
            $request->per_page ?? 10,
            $request->search,
        );

        return Inertia::render('Product/Category/Index', [
            'categories' => $categories,
            'filters' => $request->only(['search', 'per_page']),
        ]);
    }

    /**
     * Menyimpan kategori baru
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name'
        ]);

        try {
            $this->categoryService->storeCategory($request->only('name'));

            return redirect()->back()->with('message', 'Kategori berhasil ditambahkan');
        } catch (Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Memperbarui kategori yang sudah ada
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name,' . $id
        ]);

        try {
            $this->categoryService->updateCategory($id, $request->only('name'));

            return redirect()->back()->with('message', 'Kategori berhasil diperbarui');
        } catch (Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    /**
     * Menghapus kategori
     */
    public function destroy($id)
    {
        try {
            $this->categoryService->destroyCategory($id);

            return redirect()->back()->with('message', 'Kategori berhasil dihapus');
        } catch (Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }
}
