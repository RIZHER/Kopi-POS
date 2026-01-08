<?php

namespace App\Services\Product\Unit;

use App\Repositories\Product\Unit\UnitRepositoryInterface;
use Exception;

class UnitServiceImplement implements UnitServiceInterface
{
    protected $unitRepo;

    public function __construct(UnitRepositoryInterface $unitRepo)
    {
        $this->unitRepo = $unitRepo;
    }

    public function getUnitList($perPage = 10, $search = null)
    {
        return $this->unitRepo->getAll($perPage, $search);
    }

    public function getUnitById($id)
    {
        $unit = $this->unitRepo->find($id);
        if (!$unit) {
            throw new Exception("Satuan unit tidak ditemukan.");
        }
        return $unit;
    }

    public function storeUnit(array $data)
    {
        $data['created_at'] = now();
        $data['updated_at'] = now();

        try {
            return $this->unitRepo->create($data);
        } catch (Exception $e) {
            throw new Exception("Gagal menyimpan satuan: " . $e->getMessage());
        }
    }

    public function updateUnit($id, array $data)
    {
        $this->getUnitById($id);
        $data['updated_at'] = now();

        try {
            return $this->unitRepo->update($id, $data);
        } catch (Exception $e) {
            throw new Exception("Gagal memperbarui satuan: " . $e->getMessage());
        }
    }

    public function destroyUnit($id)
    {
        $this->getUnitById($id);
        try {
            return $this->unitRepo->delete($id);
        } catch (Exception $e) {
            throw new Exception("Gagal menghapus satuan: " . $e->getMessage());
        }
    }
}
