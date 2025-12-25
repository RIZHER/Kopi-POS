import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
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
import { toast } from "sonner";

export default function DeleteUserForm({ className = "" }) {
    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
    } = useForm({
        password: "",
    });

    const deleteUser = (e) => {
        destroy(route("profile.destroy"), {
            preserveScroll: true,
            onSuccess: () => toast.success("Akun berhasil dihapus"),
            onError: () =>
                toast.error("Gagal menghapus akun, periksa kata sandi Anda"),
            onFinish: () => reset(),
        });
    };

    return (
        <Card className={`rounded-md shadow-sm border-destructive/20 ${className}`}>
            <CardHeader>
                <CardTitle className="text-destructive">Hapus Akun</CardTitle>
                <CardDescription>
                    Setelah akun Anda dihapus, semua sumber daya dan datanya
                    akan dihapus secara permanen.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button
                            variant="destructive"
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            Hapus Akun Saya
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                Apakah Anda benar-benar yakin?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                Tindakan ini tidak dapat dibatalkan. Silakan
                                masukkan kata sandi Anda untuk mengonfirmasi.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <div className="py-4 space-y-2">
                            <Label htmlFor="password" title="Password">
                                Konfirmasi Kata Sandi
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                                placeholder="******"
                                className="mt-1"
                            />
                            {errors.password && (
                                <p className="text-sm text-destructive">
                                    {errors.password}
                                </p>
                            )}
                        </div>className={className}className={className}

                        <AlertDialogFooter>
                            <AlertDialogCancel onClick={() => reset()}>
                                Batal
                            </AlertDialogCancel>
                            <Button
                                variant="destructive"
                                onClick={deleteUser}
                                disabled={processing || !data.password}
                            >
                                {processing ? "Menghapus..." : "Ya, Hapus Akun"}
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CardContent>
        </Card>
    );
}
