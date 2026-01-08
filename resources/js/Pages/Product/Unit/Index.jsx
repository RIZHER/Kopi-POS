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

import { Plus, Pencil, Trash2, Ruler, Search } from "lucide-react";
import UnitForm from "./Partials/UnitForm";
import DeleteUnitDialog from "./Partials/DeleteUnitDialog";
import coffeeImg from "@/assets/coffee-img.jpg";
import bgLogin from "@/assets/bg-login.jpg";

export default function Index({ auth, units, filters }) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedUnit, setSelectedUnit] = useState(null);
    const [search, setSearch] = useState(filters?.search || "");

    const openAddModal = () => {
        setSelectedUnit(null);
        setIsFormOpen(true);
    };

    const openEditModal = (unit) => {
        setSelectedUnit(unit);
        setIsFormOpen(true);
    };

    const openDeleteModal = (unit) => {
        setSelectedUnit(unit);
        setIsDeleteOpen(true);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            route("units.index"),
            { search, per_page: filters?.per_page || 10 },
            { preserveState: true }
        );
    };

    const handlePerPageChange = (value) => {
        router.get(
            route("units.index"),
            {
                search: filters?.search || "",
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
                    Manajemen Satuan (Unit)
                </h2>
            }
        >
            <Head title="Satuan Produk" />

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
                                    Satuan{" "}
                                    <span className="text-amber-200">
                                        Ukur (Unit)
                                    </span>
                                </h2>
                                <p className="text-sm md:text-md text-white/80 font-medium max-w-lg italic">
                                    "Tentukan standar takaran untuk setiap
                                    produk guna memastikan akurasi stok dan
                                    konsistensi penyajian."
                                </p>
                            </div>
                        </div>

                        <div className="absolute right-6 hidden md:block text-white/100">
                            <Ruler size={120} strokeWidth={1} />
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
                                        <CardTitle> Daftar Satuan</CardTitle>
                                        <CardDescription>
                                            Kelola satuan ukur produk (Pcs, Cup,
                                            Gram, dll).
                                        </CardDescription>
                                    </div>
                                    <div className="flex flex-row gap-2">
                                        <form
                                            onSubmit={handleSearch}
                                            className="relative w-full md:w-96"
                                        >
                                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                placeholder="Cari nama..."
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
                                            Tambah Satuan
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
                                                Nama Satuan
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white rounded-tr-sm text-center w-[100px] pr-5 md:pr-10">
                                                Aksi
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {units.data.length > 0 ? (
                                            units.data.map((unit, index) => (
                                                <TableRow key={unit.id}>
                                                    <TableCell className="font-medium pl-5 md:pl-10">
                                                        {units.from + index}
                                                    </TableCell>
                                                    <TableCell className="font-medium">
                                                        {unit.name}
                                                    </TableCell>
                                                    <TableCell className="text-center w-[100px] pr-5 md:pr-10 whitespace-nowrap">
                                                        <Button
                                                            variant="outline"
                                                            className="bg-blue-700 hover:bg-blue-800 mr-2 text-white border-none"
                                                            onClick={() =>
                                                                openEditModal(
                                                                    unit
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
                                                                    unit
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                            Hapus
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell
                                                    colSpan={3}
                                                    className="text-center py-10 text-gray-500"
                                                >
                                                    Belum ada data satuan.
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
                                                units?.per_page?.toString() ||
                                                "10"
                                            }
                                            onValueChange={handlePerPageChange}
                                        >
                                            <SelectTrigger className="w-[70px] h-8 text-black bg-white border-gray-200">
                                                <SelectValue
                                                    placeholder={
                                                        units?.per_page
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
                                            {units?.from || 0}
                                        </span>{" "}
                                        -{" "}
                                        <span className="font-medium text-gray-700">
                                            {units?.to || 0}
                                        </span>{" "}
                                        dari{" "}
                                        <span className="font-medium text-gray-700">
                                            {units?.total || 0}
                                        </span>{" "}
                                        satuan produk
                                    </span>
                                </div>

                                <div className="flex gap-1 flex-wrap justify-center">
                                    {units?.links?.map((link, index) => {
                                        
                                        const totalLinks = units.links.length;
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

                <UnitForm
                    open={isFormOpen}
                    setOpen={setIsFormOpen}
                    unit={selectedUnit}
                />
                <DeleteUnitDialog
                    open={isDeleteOpen}
                    setOpen={setIsDeleteOpen}
                    unit={selectedUnit}
                />
            </div>
        </AuthenticatedLayout>
    );
}
