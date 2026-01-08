import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm, router, Link } from "@inertiajs/react";
import { Users, Pencil, Trash2, UserPlus, Search } from "lucide-react";
import { useState } from "react";
import CreateUserForm from "./Partials/CreateUserForm";
import EditUserForm from "./Partials/EditUserForm";
import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import coffeeImg from "@/assets/coffee-img.jpg";
import bgLogin from "@/assets/bg-login.jpg";

export default function Index({ auth, users, filters }) {
    const [openCreate, setOpenCreate] = useState(false);
    const { delete: destroy } = useForm();
    const [openEdit, setOpenEdit] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [search, setSearch] = useState(filters?.search || "");

    const handleDelete = (id) => {
        destroy(route("users.destroy", id), {
            onSuccess: (page) => {
                const message =
                    page.props.flash?.message || "User berhasil dihapus";
                toast.success(message);
            },
            onError: (errors) => {
                const errorMsg = errors.error || "Gagal menghapus user";
                toast.error(errorMsg);
            },
        });
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
        setOpenEdit(true);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            route("users.index"),
            {
                search: search,
                per_page: filters?.per_page || 10,
            },
            { preserveState: true }
        );
    };

    const handlePerPageChange = (value) => {
        router.get(
            route("users.index"),
            {
                search: filters?.search || "",
                per_page: value,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-md leading-tight">
                    User Management
                </h2>
            }
        >
            <Head title="User Management" />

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
                                    Manajemen{" "}
                                    <span className="text-amber-200">
                                        Pengguna
                                    </span>
                                </h2>
                                <p className="text-sm md:text-md text-white/80 font-medium max-w-lg italic">
                                    "Kelola hak akses dan koordinasikan tim Anda
                                    untuk operasional kedai yang lebih efisien."
                                </p>
                            </div>
                        </div>

                        <div className="absolute right-6 hidden md:block text-white/100">
                            <Users size={120} strokeWidth={1} />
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
                                        <CardTitle>Daftar Pengguna</CardTitle>
                                        <CardDescription>
                                            Kelola akun akses sistem Kopi POS
                                            Anda.
                                        </CardDescription>
                                    </div>
                                    <div className="flex flex-row gap-2">
                                        <form
                                            onSubmit={handleSearch}
                                            className="relative w-full md:w-96"
                                        >
                                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                placeholder="Cari nama atau email..."
                                                className="pl-8"
                                                value={search}
                                                onChange={(e) =>
                                                    setSearch(e.target.value)
                                                }
                                            />
                                        </form>
                                        <Button
                                            className="bg-green-600 hover:bg-green-900 text-white"
                                            onClick={() => setOpenCreate(true)}
                                        >
                                            <UserPlus className="h-4 w-4" />
                                            Tambah User
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-500 fill-mode-both">
                                <Table>
                                    <TableHeader className="">
                                        <TableRow>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white rounded-tl-sm pl-5 md:pl-10">
                                                No
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white">
                                                Nama
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white">
                                                Email
                                            </TableHead>
                                            <TableHead className="font-bold text-base bg-coffee-900 text-white rounded-tr-sm text-center w-[100px] pr-5 md:pr-10">
                                                Aksi
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {users.data.length > 0 ? (
                                            users.data.map((user, index) => (
                                                <TableRow key={user.id}>
                                                    <TableCell className="font-medium pl-5 md:pl-10">
                                                        {users.from + index}
                                                    </TableCell>
                                                    <TableCell>
                                                        {user.name}
                                                    </TableCell>
                                                    <TableCell>
                                                        {user.email}
                                                    </TableCell>
                                                    <TableCell className="text-center w-[100px] pr-5 md:pr-10 whitespace-nowrap">
                                                        <Button
                                                            variant="outline"
                                                            className="bg-blue-700 hover:bg-blue-800 mr-2 text-white border-none"
                                                            onClick={() =>
                                                                handleEdit(user)
                                                            }
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                            Ubah
                                                        </Button>
                                                        <AlertDialog>
                                                            <AlertDialogTrigger
                                                                asChild
                                                            >
                                                                <Button
                                                                    variant="outline"
                                                                    className="bg-red-700 hover:bg-red-800 text-white border-none"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                    Hapus
                                                                </Button>
                                                            </AlertDialogTrigger>
                                                            <AlertDialogContent>
                                                                <AlertDialogHeader>
                                                                    <AlertDialogTitle>
                                                                        Apakah
                                                                        Anda
                                                                        benar-benar
                                                                        yakin?
                                                                    </AlertDialogTitle>
                                                                    <AlertDialogDescription>
                                                                        Tindakan
                                                                        ini
                                                                        tidak
                                                                        dapat
                                                                        dibatalkan.
                                                                        Data
                                                                        pengguna
                                                                        <span className="font-bold text-black ml-1">
                                                                            "
                                                                            {
                                                                                user.name
                                                                            }
                                                                            "
                                                                        </span>
                                                                        akan
                                                                        dihapus
                                                                        secara
                                                                        permanen
                                                                        dari
                                                                        server.
                                                                    </AlertDialogDescription>
                                                                </AlertDialogHeader>
                                                                <AlertDialogFooter>
                                                                    <AlertDialogCancel>
                                                                        Batal
                                                                    </AlertDialogCancel>
                                                                    <AlertDialogAction
                                                                        className="bg-red-700 hover:bg-red-800"
                                                                        onClick={() =>
                                                                            handleDelete(
                                                                                user.id
                                                                            )
                                                                        }
                                                                    >
                                                                        Ya,
                                                                        Hapus
                                                                        Data
                                                                    </AlertDialogAction>
                                                                </AlertDialogFooter>
                                                            </AlertDialogContent>
                                                        </AlertDialog>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell
                                                    colSpan={4}
                                                    className="h-24 text-center"
                                                >
                                                    Tidak ada data pengguna.
                                                </TableCell>
                                            </TableRow>
                                        )}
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
                                                users?.per_page?.toString() ||
                                                "10"
                                            }
                                            onValueChange={handlePerPageChange}
                                        >
                                            <SelectTrigger className="w-[70px] h-8 text-black bg-white focus:ring-0 focus:ring-offset-0 border-gray-200 shadow-sm">
                                                <SelectValue
                                                    placeholder={
                                                        users?.per_page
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
                                            {users?.from || 0}
                                        </span>{" "}
                                        -{" "}
                                        <span className="font-medium text-gray-700">
                                            {users?.to || 0}
                                        </span>{" "}
                                        dari{" "}
                                        <span className="font-medium text-gray-700">
                                            {users?.total || 0}
                                        </span>{" "}
                                        pengguna
                                    </span>
                                </div>

                                <div className="flex gap-1 flex-wrap justify-center">
                                    {users?.links?.map((link, index) => {
                                        const totalLinks = users.links.length;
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
                <CreateUserForm open={openCreate} setOpen={setOpenCreate} />
                <EditUserForm
                    open={openEdit}
                    setOpen={setOpenEdit}
                    user={selectedUser}
                />
            </div>
        </AuthenticatedLayout>
    );
}
