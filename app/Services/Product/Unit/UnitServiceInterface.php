<?php

namespace App\Services\Product\Unit;

interface UnitServiceInterface
{
    public function getUnitList($perPage);
    public function getUnitById($id);
    public function storeUnit(array $data);
    public function updateUnit($id, array $data);
    public function destroyUnit($id);
}
