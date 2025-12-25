import { useForm } from "@inertiajs/react";
import { useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function UnitForm({ open, setOpen, unit }) {
    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: "",
    });

    useEffect(() => {
        if (unit) {
            setData("name", unit.name);
        } else {
            reset();
        }
    }, [unit, open]);

    const submit = (e) => {
        e.preventDefault();
        if (unit) {
            put(route("units.update", unit.id), {
                onSuccess: () => {
                    toast.success("Satuan berhasil diperbarui");
                    closeModal();
                },
            });
        } else {
            post(route("units.store"), {
                onSuccess: () => {
                    toast.success("Satuan berhasil ditambahkan");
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
                        <DialogTitle>{unit ? "Edit Satuan" : "Tambah Satuan Baru"}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama Satuan</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                placeholder="Pcs, Cup, Box, dll"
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
