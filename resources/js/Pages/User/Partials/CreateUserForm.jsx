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

export default function CreateUserForm({ open, setOpen }) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        name: "",
        email: "",
        password: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("users.store"), {
            onSuccess: (page) => {
                setOpen(false);
                reset();
                toast.success("User berhasil dibuat");
            },
            onError: () => {
                toast.error("Terjadi kesalahan, periksa kembali inputan Anda");
            },
        });
    };

    const closeModal = () => {
        setOpen(false);
        reset();
        clearErrors();
    };

    return (
        <Dialog open={open} onOpenChange={closeModal}>
            <DialogContent className="max-w-[350px] md:max-w-[500px] rounded-md">
                <form onSubmit={submit}>
                    <DialogHeader>
                        <DialogTitle>Tambah User Baru</DialogTitle>
                        <DialogDescription>
                            Masukkan detail akun untuk memberikan akses ke sistem POS.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama Lengkap</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                placeholder="Masukkan nama..."
                                className={errors.name ? "border-red-500" : ""}
                            />
                            {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData("email", e.target.value)}
                                placeholder="nama@pos.com"
                                className={errors.email ? "border-red-500" : ""}
                            />
                            {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) => setData("password", e.target.value)}
                                placeholder="Minimal 6 karakter"
                                className={errors.password ? "border-red-500" : ""}
                            />
                            {errors.password && <span className="text-xs text-red-500">{errors.password}</span>}
                        </div>
                    </div>

                    <DialogFooter className="gap-2 md:gap-0">
                        <Button type="button" variant="outline" onClick={closeModal}>
                            Batal
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-coffee-800 hover:bg-coffee-900 text-white"
                        >
                            {processing ? "Menyimpan..." : "Simpan User"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
