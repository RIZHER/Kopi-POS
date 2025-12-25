import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2, Search, Image as ImageIcon } from "lucide-react";
import ProductForm from "./Partials/ProductForm";
import DeleteProductDialog from "./Partials/DeleteProductDialog";
import { Badge } from "@/components/ui/badge";

export default function Index({ auth, products, categories, units, filters }) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [search, setSearch] = useState(filters.search || "");

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('products.index'), { search, category: filters.category }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-md leading-tight">Menu List</h2>}
        >
            <Head title="Daftar Produk" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                            <form onSubmit={handleSearch} className="relative w-full md:w-96">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Cari nama atau barcode..."
                                    className="pl-8"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </form>
                            <Button onClick={() => { setSelectedProduct(null); setIsFormOpen(true); }} className="bg-coffee-800 hover:bg-coffee-900 w-full md:w-auto">
                                <Plus className="w-4 h-4 mr-2" /> Tambah Produk
                            </Button>
                        </div>

                        <div className="border rounded-md">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Produk</TableHead>
                                        <TableHead>Kategori</TableHead>
                                        <TableHead>Harga Jual</TableHead>
                                        <TableHead>Stok</TableHead>
                                        <TableHead className="text-right">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {products.data.map((product) => (
                                        <TableRow key={product.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                                                        {product.image ? (
                                                            <img src={`/storage/${product.image}`} alt={product.name} className="object-cover w-full h-full" />
                                                        ) : (
                                                            <ImageIcon className="w-5 h-5 text-gray-400" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium">{product.name}</div>
                                                        <div className="text-xs text-gray-500">{product.barcode || '-'}</div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{product.category_name}</Badge>
                                            </TableCell>
                                            <TableCell>Rp {Number(product.price).toLocaleString('id-ID')}</TableCell>
                                            <TableCell>
                                                <span className={product.stock <= product.minimum_stock ? "text-red-600 font-bold" : ""}>
                                                    {product.stock} {product.unit_name}
                                                </span>
                                            </TableCell>
                                            <TableCell className="text-right space-x-2">
                                                <Button variant="ghost" size="icon" onClick={() => { setSelectedProduct(product); setIsFormOpen(true); }}>
                                                    <Pencil className="w-4 h-4 text-blue-600" />
                                                </Button>
                                                <Button variant="ghost" size="icon" onClick={() => { setSelectedProduct(product); setIsDeleteOpen(true); }}>
                                                    <Trash2 className="w-4 h-4 text-red-600" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </div>
            </div>

            <ProductForm
                open={isFormOpen}
                setOpen={setIsFormOpen}
                product={selectedProduct}
                categories={categories}
                units={units}
            />
            <DeleteProductDialog
                open={isDeleteOpen}
                setOpen={setIsDeleteOpen}
                product={selectedProduct}
            />
        </AuthenticatedLayout>
    );
}
