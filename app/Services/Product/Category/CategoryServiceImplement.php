<?php

namespace App\Services\Product\Category;

use App\Repositories\Product\Category\CategoryRepositoryInterface;
use Illuminate\Support\Str;
use Exception;

class CategoryServiceImplement implements CategoryServiceInterface
{
    protected $categoryRepo;

    public function __construct(CategoryRepositoryInterface $categoryRepo)
    {
        $this->categoryRepo = $categoryRepo;
    }

    public function getCategoryList($perPage = 10, $search = null)
    {
        return $this->categoryRepo->getAll($perPage, $search);
    }

    public function getCategoryById($id)
    {
        $category = $this->categoryRepo->find($id);
        if (!$category) {
            throw new Exception("Kategori tidak ditemukan.");
        }
        return $category;
    }

    public function storeCategory(array $data)
    {
        $data['slug'] = Str::slug($data['name']);
        $data['created_at'] = now();
        $data['updated_at'] = now();

        try {
            return $this->categoryRepo->create($data);
        } catch (Exception $e) {
            throw new Exception("Gagal menyimpan kategori: " . $e->getMessage());
        }
    }

    public function updateCategory($id, array $data)
    {
        // Pastikan kategori ada sebelum update
        $this->getCategoryById($id);

        $data['slug'] = Str::slug($data['name']);
        $data['updated_at'] = now();

        try {
            return $this->categoryRepo->update($id, $data);
        } catch (Exception $e) {
            throw new Exception("Gagal memperbarui kategori: " . $e->getMessage());
        }
    }

    public function destroyCategory($id)
    {
        // Pastikan kategori ada sebelum hapus
        $this->getCategoryById($id);

        try {
            return $this->categoryRepo->delete($id);
        } catch (Exception $e) {
            throw new Exception("Gagal menghapus kategori: " . $e->getMessage());
        }
    }
}
