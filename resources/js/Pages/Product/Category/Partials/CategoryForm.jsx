import { useForm } from "@inertiajs/react";
import { useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function CategoryForm({ open, setOpen, category }) {
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: "",
    });

    useEffect(() => {
        if (category) {
            setData("name", category.name);
        } else {
            reset();
        }
    }, [category, open]);

    const submit = (e) => {
        e.preventDefault();
        if (category) {
            put(route("categories.update", category.id), {
                onSuccess: () => {
                    toast.success("Kategori berhasil diperbarui");
                    closeModal();
                },
            });
        } else {
            post(route("categories.store"), {
                onSuccess: () => {
                    toast.success("Kategori berhasil ditambahkan");
                    closeModal();
                },
            });
        }
    };

    const closeModal = () => {
        setOpen(false);
        reset();
        clearErrors();
    };

    return (
        <Dialog open={open} onOpenChange={closeModal}>
            <DialogContent className="bg-white">
                <form onSubmit={submit}>
                    <DialogHeader>
                        <DialogTitle>{category ? "Edit Kategori" : "Tambah Kategori Baru"}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama Kategori</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                placeholder="Contoh: Coffee, Dessert, dll"
                                className={errors.name ? "border-red-500" : ""}
                            />
                            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="ghost" onClick={closeModal}>Batal</Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? "Menyimpan..." : "Simpan"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
