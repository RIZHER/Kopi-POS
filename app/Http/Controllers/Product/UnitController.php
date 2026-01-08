<?php

namespace App\Http\Controllers\Product;

use App\Http\Controllers\Controller;
use App\Services\Product\Unit\UnitServiceInterface;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UnitController extends Controller
{
    protected $unitService;

    public function __construct(UnitServiceInterface $unitService)
    {
        $this->unitService = $unitService;
    }

    public function index(Request $request)
    {
        $units = $this->unitService->getUnitList(
            $request->per_page ?? 10,
            $request->search,
        );

        return Inertia::render('Product/Unit/Index', [
            'units' => $units,
            'filters' => $request->only(['search', 'per_page']),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string|max:50|unique:units']);

        try {
            $this->unitService->storeUnit($request->only('name'));
            return redirect()->back()->with('message', 'Satuan berhasil ditambahkan');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function update(Request $request, $id)
    {
        $request->validate(['name' => 'required|string|max:50|unique:units,name,'.$id]);

        try {
            $this->unitService->updateUnit($id, $request->only('name'));
            return redirect()->back()->with('message', 'Satuan berhasil diperbarui');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function destroy($id)
    {
        try {
            $this->unitService->destroyUnit($id);
            return redirect()->back()->with('message', 'Satuan berhasil dihapus');
        } catch (\Exception $e) {
            return redirect()->back()->withErrors(['error' => $e->getMessage()]);
        }
    }
}
