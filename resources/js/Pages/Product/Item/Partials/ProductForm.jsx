import { useForm } from "@inertiajs/react";
import { useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function ProductForm({
    open,
    setOpen,
    product,
    categories,
    units,
}) {
    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            name: "",
            category_id: "",
            unit_id: "",
            barcode: "", // State barcode
            cost_price: 0,
            price: 0,
            stock: 0,
            minimum_stock: 5,
            image: null,
        });

    useEffect(() => {
        if (product) {
            setData({
                name: product.name ?? "",
                category_id: product.category_id?.toString() ?? "",
                unit_id: product.unit_id?.toString() ?? "",
                barcode: product.barcode ?? "", // Load barcode saat edit
                cost_price: product.cost_price ?? 0,
                price: product.price ?? 0,
                stock: product.stock ?? 0,
                minimum_stock: product.minimum_stock ?? 5,
                image: null,
            });
        } else {
            reset();
        }
    }, [product, open]);

    const submit = (e) => {
        e.preventDefault();

        if (product) {
            post(route("products.update", product.id), {
                forceFormData: true,
                onBefore: () => {
                    data._method = "PUT";
                },
                onSuccess: () => {
                    toast.success("Produk berhasil diperbarui");
                    setOpen(false);
                },
            });
        } else {
            post(route("products.store"), {
                onSuccess: () => {
                    toast.success("Produk berhasil ditambahkan");
                    setOpen(false);
                    reset();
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
            <DialogContent className="max-w-2xl bg-white max-h-[90vh] overflow-y-auto">
                <form onSubmit={submit} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>
                            {product ? "Edit Produk" : "Tambah Produk Baru"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Nama Produk - Full Width */}
                        <div className="space-y-2 col-span-1 md:col-span-2">
                            <Label htmlFor="name">Nama Produk</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                placeholder="Masukkan nama produk"
                            />
                            {errors.name && (
                                <span className="text-xs text-red-500">
                                    {errors.name}
                                </span>
                            )}
                        </div>

                        {/* Barcode - Full Width atau setengah sesuai selera */}
                        <div className="space-y-2 col-span-1 md:col-span-2">
                            <Label htmlFor="barcode">Barcode (EAN/UPC)</Label>
                            <Input
                                id="barcode"
                                value={data.barcode}
                                onChange={(e) =>
                                    setData("barcode", e.target.value)
                                }
                                placeholder="Scan atau ketik barcode (Opsional)"
                            />
                            {errors.barcode && (
                                <span className="text-xs text-red-500">
                                    {errors.barcode}
                                </span>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Kategori</Label>
                            <Select
                                onValueChange={(v) => setData("category_id", v)}
                                value={data.category_id}
                            >
                                <SelectTrigger
                                    className={
                                        errors.category_id
                                            ? "border-red-500"
                                            : ""
                                    }
                                >
                                    <SelectValue placeholder="Pilih Kategori" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((c) => (
                                        <SelectItem
                                            key={c.id}
                                            value={c.id.toString()}
                                        >
                                            {c.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.category_id && (
                                <span className="text-xs text-red-500">
                                    {errors.category_id}
                                </span>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Satuan</Label>
                            <Select
                                onValueChange={(v) => setData("unit_id", v)}
                                value={data.unit_id}
                            >
                                <SelectTrigger
                                    className={
                                        errors.unit_id ? "border-red-500" : ""
                                    }
                                >
                                    <SelectValue placeholder="Pilih Satuan" />
                                </SelectTrigger>
                                <SelectContent>
                                    {units.map((u) => (
                                        <SelectItem
                                            key={u.id}
                                            value={u.id.toString()}
                                        >
                                            {u.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.unit_id && (
                                <span className="text-xs text-red-500">
                                    {errors.unit_id}
                                </span>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Harga Modal (Cost)</Label>
                            <Input
                                type="number"
                                value={data.cost_price}
                                onChange={(e) =>
                                    setData("cost_price", e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Harga Jual</Label>
                            <Input
                                type="number"
                                value={data.price}
                                onChange={(e) =>
                                    setData("price", e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Stok</Label>
                            <Input
                                type="number"
                                value={data.stock}
                                onChange={(e) =>
                                    setData("stock", e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Min. Stok (Alert)</Label>
                            <Input
                                type="number"
                                value={data.minimum_stock}
                                onChange={(e) =>
                                    setData("minimum_stock", e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-2 col-span-1 md:col-span-2">
                            <Label>Foto Produk</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setData("image", e.target.files[0])
                                }
                            />
                            <p className="text-[10px] text-gray-400">
                                Format: JPG, PNG. Maksimal 2MB
                            </p>
                        </div>
                    </div>

                    <DialogFooter className="mt-6">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={closeModal}
                        >
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing
                                ? "Menyimpan..."
                                : product
                                ? "Perbarui Produk"
                                : "Simpan Produk"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
