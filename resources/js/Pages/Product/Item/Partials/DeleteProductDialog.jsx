import { useForm } from "@inertiajs/react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

export default function DeleteProductDialog({ open, setOpen, product }) {
    const { delete: destroy, processing } = useForm();

    const handleDelete = () => {
        destroy(route("products.destroy", product.id), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`Produk ${product.name} berhasil dihapus`);
                setOpen(false);
            },
            onError: () => {
                toast.error("Gagal menghapus produk. Pastikan produk tidak terikat dengan data transaksi.");
                setOpen(false);
            },
        });
    };

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent className="bg-white">
                <AlertDialogHeader>
                    <AlertDialogTitle>Hapus Produk?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Apakah Anda yakin ingin menghapus <strong>{product?.name}</strong>?
                        Tindakan ini akan menghapus data produk secara permanen dari sistem.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Batal</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDelete}
                        disabled={processing}
                        className="bg-red-600 hover:bg-red-700 text-white"
                    >
                        {processing ? "Menghapus..." : "Ya, Hapus Produk"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
