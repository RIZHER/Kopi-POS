import { useEffect } from "react";
import { useForm } from "@inertiajs/react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function EditUserForm({ open, setOpen, user }) {
    // 1. Inisialisasi Form
    const { data, setData, put, processing, errors, reset, clearErrors } =
        useForm({
            name: "",
            email: "",
            password: "", // Kosongkan secara default
        });

    // 2. Sinkronisasi data saat modal dibuka atau user berubah
    useEffect(() => {
        if (open && user) {
            setData({
                name: user.name || "",
                email: user.email || "",
                password: "", // Reset field password saat ganti user
            });
        }
    }, [open, user]);

    // 3. Fungsi Submit
    const handleSubmit = (e) => {
        e.preventDefault();

        put(route("users.update", user.id), {
            onSuccess: (page) => {
                const message =
                    page.props.flash?.message || "User berhasil diperbarui";
                toast.success(message);
                closeModal();
            },
            onError: (err) => {
                const errorMsg =
                    err.error || "Terjadi kesalahan saat memperbarui data";
                toast.error(errorMsg);
            },
            preserveScroll: true,
        });
    };

    // 4. Fungsi Tutup Modal
    const closeModal = () => {
        setOpen(false);
        reset();
        clearErrors();
    };

    return (
        <Dialog open={open} onOpenChange={closeModal}>
            <DialogContent className="max-w-[350px] md:max-w-[500px] rounded-md bg-white">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Ubah Pengguna</DialogTitle>
                        <DialogDescription>
                            Perbarui informasi akun{" "}
                            <span className="font-bold text-coffee-900">
                                {user?.name}
                            </span>
                            . Tekan simpan setelah selesai.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                        {/* Field Nama */}
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama Lengkap</Label>
                            <Input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                className={errors.name ? "border-red-500" : ""}
                                placeholder="Masukkan nama lengkap"
                                required
                            />
                            {errors.name && (
                                <p className="text-xs text-red-500 font-medium">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Field Email */}
                        <div className="grid gap-2">
                            <Label htmlFor="email">Alamat Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData("email", e.target.value)
                                }
                                className={errors.email ? "border-red-500" : ""}
                                placeholder="nama@perusahaan.com"
                                required
                            />
                            {errors.email && (
                                <p className="text-xs text-red-500 font-medium">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Field Password */}
                        <div className="grid gap-2 border-t pt-4">
                            <Label htmlFor="password">
                                Password{" "}
                                <span className="text-[10px] text-gray-400 font-normal uppercase italic">
                                    (Opsional)
                                </span>
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                                className={
                                    errors.password ? "border-red-500" : ""
                                }
                                placeholder="Isi hanya jika ingin mengganti password"
                            />
                            <p className="text-[10px] text-gray-500">
                                Biarkan kosong jika tidak ingin mengubah
                                password lama.
                            </p>
                            {errors.password && (
                                <p className="text-xs text-red-500 font-medium">
                                    {errors.password}
                                </p>
                            )}
                        </div>
                    </div>

                    <DialogFooter className="gap-2 md:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={closeModal}
                            className="hover:bg-gray-100"
                        >
                            Batal
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-coffee-800 hover:bg-coffee-900 text-white"
                        >
                            {processing ? "Menyimpan..." : "Simpan Perubahan"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
