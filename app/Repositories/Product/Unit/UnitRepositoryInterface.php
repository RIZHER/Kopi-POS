<?php

namespace App\Repositories\Product\Unit;

interface UnitRepositoryInterface
{
    public function getAll($perPage);
    public function getAllWithoutPagination();
    public function create(array $data);
    public function find($id);
    public function update($id, array $data);
    public function delete($id);
}
