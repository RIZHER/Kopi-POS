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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Plus, Pencil, Trash2, LayoutGrid, Search } from "lucide-react";
import CategoryForm from "./Partials/CategoryForm";
import DeleteCategoryDialog from "./Partials/DeleteCategoryDialog";
import coffeeImg from "@/assets/coffee-img.jpg";
import bgLogin from "@/assets/bg-login.jpg";

export default function Index({ auth, categories, filters }) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [search, setSearch] = useState(filters?.search || "");

    const openAddModal = () => {
        setSelectedCategory(null);
        setIsFormOpen(true);
    };

    const openEditModal = (category) => {
        setSelectedCategory(category);
        setIsFormOpen(true);
    };

    const openDeleteModal = (category) => {
        setSelectedCategory(category);
        setIsDeleteOpen(true);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            route("categories.index"),
            { search, category: filters.category, per_page: filters.per_page },
            { preserveState: true }
        );
    };

    const handlePerPageChange = (value) => {
        router.get(
            route("categories.index"),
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
                    Manajemen Kategori
                </h2>
            }
        >
            <Head title="Kategori Produk" />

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
                                    Kategori{" "}
                                    <span className="text-amber-200">
                                        Produk
                                    </span>
                                </h2>
                                <p className="text-sm md:text-md text-white/80 font-medium max-w-lg italic">
                                    "Organisir menu Anda ke dalam kelompok yang
                                    rapi untuk mempermudah navigasi dan
                                    pemesanan."
                                </p>
                            </div>
                        </div>

                        <div className="absolute right-6 hidden md:block text-white/100">
                            <LayoutGrid size={120} strokeWidth={1} />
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
                                        <CardTitle>Daftar Kategori</CardTitle>
                                        <CardDescription>
                                            Kelola kelompok menu makanan dan
                                            minuman Anda.
                                        </CardDescription>
                                    </div>
                                    <div className="flex flex-row gap-2">
                                        <form
                                            onSubmit={handleSearch}
                                            className="relative w-full md:w-96"
                                        >
                                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                placeholder="Cari kategori atau slug..."
                                                className="pl-8"
                                                value={search}
                                                onChange={(e) =>
                                                    setSearch(e.target.value)
                                                }
                                            />
                                        </form>
                                        <Button
                                            className="bg-green-600 hover:bg-green-900 text-white"
                                            onClick={openAddModal}
                                        >
                                            <Plus className="h-4 w-4" />
                                            Tambah Kategori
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
                                                No
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white">
                                                Nama Kategori
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white">
                                                Slug
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white rounded-tr-sm text-center w-[100px] pr-5 md:pr-10">
                                                Aksi
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {categories.data.length > 0 ? (
                                            categories.data.map(
                                                (category, index) => (
                                                    <TableRow key={category.id}>
                                                        <TableCell className="font-medium pl-5 md:pl-10">
                                                            {categories.from +
                                                                index}
                                                        </TableCell>
                                                        <TableCell className="font-medium">
                                                            {category.name}
                                                        </TableCell>
                                                        <TableCell className="text-gray-500">
                                                            {category.slug}
                                                        </TableCell>
                                                        <TableCell className="text-center w-[100px] pr-5 md:pr-10 whitespace-nowrap">
                                                            <Button
                                                                variant="outline"
                                                                className="bg-blue-700 hover:bg-blue-800 mr-2 text-white border-none"
                                                                onClick={() =>
                                                                    openEditModal(
                                                                        category
                                                                    )
                                                                }
                                                            >
                                                                <Pencil className="h-4 w-4" />
                                                                Ubah
                                                            </Button>
                                                            <Button
                                                                variant="outline"
                                                                className="bg-red-700 hover:bg-red-800 text-white border-none"
                                                                onClick={() =>
                                                                    openDeleteModal(
                                                                        category
                                                                    )
                                                                }
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                                Hapus
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                )
                                            )
                                        ) : (
                                            <TableRow>
                                                <TableCell
                                                    colSpan={4}
                                                    className="text-center py-10 text-gray-500"
                                                >
                                                    Belum ada data kategori.
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-between py-4 gap-4">
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <span>Tampilkan</span>
                                        <Select
                                            value={
                                                categories?.per_page?.toString() ||
                                                "10"
                                            } // <--- Ganti ke categories
                                            onValueChange={handlePerPageChange}
                                        >
                                            <SelectTrigger className="w-[70px] h-8 text-black bg-white border-gray-200">
                                                <SelectValue
                                                    placeholder={
                                                        categories?.per_page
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
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <span>
                                        Menampilkan{" "}
                                        <span className="font-medium text-gray-700">
                                            {categories?.from || 0}
                                        </span>{" "}
                                        -{" "}
                                        <span className="font-medium text-gray-700">
                                            {categories?.to || 0}
                                        </span>{" "}
                                        dari{" "}
                                        <span className="font-medium text-gray-700">
                                            {categories?.total || 0}
                                        </span>{" "}
                                        kategori
                                    </span>
                                </div>

                                <div className="flex gap-1 flex-wrap justify-center">
                                    {categories?.links?.map((link, index) => {
                                        // <--- Ganti ke categories
                                        const totalLinks =
                                            categories.links.length;
                                        const isActive = link.active;
                                        const isPrevOrNext =
                                            index === 0 ||
                                            index === totalLinks - 1;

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
                                                data={{
                                                    search: filters.search,
                                                    per_page: filters.per_page,
                                                }}
                                                className={`px-3 py-1.5 text-xs rounded-md border transition-all ${
                                                    link.active
                                                        ? "bg-coffee-800 text-white border-coffee-800"
                                                        : "bg-white text-gray-600 border-gray-200"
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

                {/* Modal Form Tambah/Edit */}
                <CategoryForm
                    open={isFormOpen}
                    setOpen={setIsFormOpen}
                    category={selectedCategory}
                />

                {/* Dialog Konfirmasi Hapus */}
                <DeleteCategoryDialog
                    open={isDeleteOpen}
                    setOpen={setIsDeleteOpen}
                    category={selectedCategory}
                />
            </div>
        </AuthenticatedLayout>
    );
}
