import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, Link } from "@inertiajs/react";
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
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Plus,
    Pencil,
    Coffee,
    Trash2,
    Search,
    Image as ImageIcon,
} from "lucide-react";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import ProductForm from "./Partials/ProductForm";
import DeleteProductDialog from "./Partials/DeleteProductDialog";
import { Badge } from "@/components/ui/badge";
import coffeeImg from "@/assets/coffee-img.jpg";
import bgLogin from "@/assets/bg-login.jpg";

export default function Index({ auth, products, categories, units, filters }) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [search, setSearch] = useState(filters?.search || "");

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            route("products.index"),
            { search, category: filters.category, per_page: filters.per_page },
            { preserveState: true }
        );
    };

    const handlePerPageChange = (value) => {
        router.get(
            route("products.index"),
            {
                search: filters.search,
                category: filters.category,
                per_page: value,
            },
            { preserveState: true }
        );
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-md leading-tight">
                    Menu List
                </h2>
            }
        >
            <Head title="Daftar Produk" />

            <div className="p-4 md:p-6 space-y-6">
                <Card className="relative h-[150px] md:h-[180px] overflow-hidden border-none shadow-lg group rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 fill-mode-both visible">
                    <div
                        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{
                            backgroundImage: `linear-gradient(to right, rgba(48, 39, 32, 0.9), rgba(53, 40, 30, 0.4)), url(${coffeeImg})`,
                        }}
                    />

                    <CardContent className="relative z-10 h-full flex flex-col justify-center p-6 md:p-10 text-white">
                        <div className="flex items-center gap-4">
                            <div className="space-y-1">
                                <h2 className="text-xl md:text-3xl font-bold tracking-tight">
                                    Daftar{" "}
                                    <span className="text-amber-200">
                                        Menu & Produk
                                    </span>
                                </h2>
                                <p className="text-sm md:text-md text-white/80 font-medium max-w-lg italic">
                                    "Kelola detail produk, harga, dan
                                    ketersediaan menu Anda untuk pengalaman
                                    pelanggan yang maksimal."
                                </p>
                            </div>
                        </div>

                        <div className="absolute right-6 hidden md:block text-white/100">
                            <Coffee size={120} strokeWidth={1} />
                        </div>
                    </CardContent>
                </Card>
                <div>
                    <Card className="shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 fill-mode-both visible">
                        <CardHeader>
                            <Card className="rounded-md relative overflow-hidden group invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-300 fill-mode-both visible">
                                <div
                                    className="absolute inset-0 z-0 bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(${bgLogin})`,
                                    }}
                                />
                                <div className="relative z-10 h-full flex flex-col md:flex-row gap-4 md:gap-0 justify-between  p-6 md:p-10 text-white">
                                    <div>
                                        <CardTitle>
                                            Kontrol Persediaan Stok
                                        </CardTitle>
                                        <CardDescription className="max-w-[500px]">
                                            Pantau ketersediaan bahan dan produk
                                            secara real-time untuk menghindari
                                            kehabisan stok.
                                        </CardDescription>
                                    </div>
                                    <div className="flex flex-row gap-2">
                                        <form
                                            onSubmit={handleSearch}
                                            className="relative w-full md:w-96"
                                        >
                                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                placeholder="Cari nama atau barcode..."
                                                className="pl-8"
                                                value={search}
                                                onChange={(e) =>
                                                    setSearch(e.target.value)
                                                }
                                            />
                                        </form>
                                        <Button
                                            className="bg-green-600 hover:bg-green-900 text-white"
                                            onClick={() => {
                                                setSelectedProduct(null);
                                                setIsFormOpen(true);
                                            }}
                                        >
                                            <Plus className="w-4 h-4" /> Tambah
                                            Produk
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </CardHeader>

                        <CardContent>
                            <div className="rounded-md border animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-500 fill-mode-both">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white rounded-tl-sm pl-5 md:pl-10">
                                                Produk
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white">
                                                Kategori
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white">
                                                Harga Jual
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white">
                                                Stok
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white rounded-tr-sm text-center w-[100px] pr-5 md:pr-10">
                                                Aksi
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {products.data.map((product) => (
                                            <TableRow key={product.id}>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                                                            {product.image ? (
                                                                <img
                                                                    src={`/storage/${product.image}`}
                                                                    alt={
                                                                        product.name
                                                                    }
                                                                    className="object-cover w-full h-full"
                                                                />
                                                            ) : (
                                                                <ImageIcon className="w-5 h-5 text-gray-400" />
                                                            )}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium">
                                                                {product.name}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                {product.barcode ||
                                                                    "-"}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">
                                                        {product.category_name}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    Rp{" "}
                                                    {Number(
                                                        product.price
                                                    ).toLocaleString("id-ID")}
                                                </TableCell>
                                                <TableCell>
                                                    <span
                                                        className={
                                                            product.stock <=
                                                            product.minimum_stock
                                                                ? "text-red-600 font-bold"
                                                                : ""
                                                        }
                                                    >
                                                        {product.stock}{" "}
                                                        {product.unit_name}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="text-center w-[100px] pr-5 md:pr-10 whitespace-nowrap">
                                                    <Button
                                                        variant="outline"
                                                        className="bg-blue-700 hover:bg-blue-800 mr-2 text-white border-none"
                                                        onClick={() => {
                                                            setSelectedProduct(
                                                                product
                                                            );
                                                            setIsFormOpen(true);
                                                        }}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                        Ubah
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        className="bg-red-700 hover:bg-red-800 text-white border-none"
                                                        onClick={() => {
                                                            setSelectedProduct(
                                                                product
                                                            );
                                                            setIsDeleteOpen(
                                                                true
                                                            );
                                                        }}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                        Hapus
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-between py-4 gap-4">
                                {/* Info Samping Kiri */}
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <span>Tampilkan</span>
                                        <Select
                                            value={
                                                products?.per_page?.toString() ||
                                                "10"
                                            }
                                            onValueChange={handlePerPageChange}
                                        >
                                            <SelectTrigger className="w-[70px] h-8 text-black bg-white focus:ring-0 focus:ring-offset-0 border-gray-200 shadow-sm">
                                                <SelectValue
                                                    placeholder={
                                                        products?.per_page
                                                    }
                                                />
                                            </SelectTrigger>
                                            <SelectContent className="bg-white">
                                                <SelectItem value="10">
                                                    10
                                                </SelectItem>
                                                <SelectItem value="20">
                                                    20
                                                </SelectItem>
                                                <SelectItem value="50">
                                                    50
                                                </SelectItem>
                                                <SelectItem value="100">
                                                    100
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <span>
                                        Menampilkan{" "}
                                        <span className="font-medium text-gray-700">
                                            {products?.from || 0}
                                        </span>{" "}
                                        -{" "}
                                        <span className="font-medium text-gray-700">
                                            {products?.to || 0}
                                        </span>{" "}
                                        dari{" "}
                                        <span className="font-medium text-gray-700">
                                            {products?.total || 0}
                                        </span>{" "}
                                        produk
                                    </span>
                                </div>

                                {/* Tombol Halaman (Pagination) */}
                                <div className="flex gap-1 flex-wrap justify-center">
                                    {products?.links?.map((link, index) => {
                                        const totalLinks =
                                            products.links.length;
                                        const isActive = link.active;
                                        const isPrevOrNext =
                                            index === 0 ||
                                            index === totalLinks - 1;

                                        // Logika penyederhanaan nomor halaman (tanda ...)
                                        const shouldShow =
                                            isPrevOrNext ||
                                            isActive ||
                                            index === 1 ||
                                            index === 2 ||
                                            index === totalLinks - 2 ||
                                            index === totalLinks - 3;

                                        if (!shouldShow) {
                                            const prevWasHidden =
                                                index > 0 &&
                                                !(
                                                    index - 1 === 0 ||
                                                    index - 1 === 1 ||
                                                    index - 1 === 2
                                                );
                                            if (prevWasHidden) return null;
                                            return (
                                                <span
                                                    key={index}
                                                    className="px-2 text-gray-400"
                                                >
                                                    ...
                                                </span>
                                            );
                                        }

                                        return (
                                            <Link
                                                key={index}
                                                href={link.url || "#"}
                                                preserveScroll
                                                preserveState
                                                // Pastikan link menyertakan filter saat ini
                                                data={{
                                                    search: filters.search,
                                                    category: filters.category,
                                                    per_page: filters.per_page,
                                                }}
                                                onClick={(e) =>
                                                    !link.url &&
                                                    e.preventDefault()
                                                }
                                                className={`px-3 py-1.5 text-xs rounded-md border transition-all flex items-center justify-center min-w-[32px] ${
                                                    link.active
                                                        ? "bg-coffee-800 text-white border-coffee-800"
                                                        : "bg-white text-gray-600 hover:bg-gray-50 border-gray-200"
                                                } ${
                                                    !link.url
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : "cursor-pointer"
                                                }`}
                                                dangerouslySetInnerHTML={{
                                                    __html: link.label,
                                                }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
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
            </div>
        </AuthenticatedLayout>
    );
}
