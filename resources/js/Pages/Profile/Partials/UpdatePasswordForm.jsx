import { useRef } from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export default function UpdatePasswordForm({ className = '' }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const { data, setData, errors, put, reset, processing } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();
        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                toast.success("Kata sandi berhasil diperbarui");
            },
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }
                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
                toast.error("Gagal memperbarui kata sandi");
            },
        });
    };

    return (
        <Card className={`rounded-md shadow-sm border-destructive/20 ${className}`}>
            <CardHeader>
                <CardTitle>Perbarui Kata Sandi</CardTitle>
                <CardDescription>
                    Pastikan akun Anda menggunakan kata sandi yang panjang dan acak agar tetap aman.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={updatePassword} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="current_password">Kata Sandi Saat Ini</Label>
                        <Input
                            id="current_password"
                            ref={currentPasswordInput}
                            value={data.current_password}
                            placeholder="******"
                            onChange={(e) => setData('current_password', e.target.value)}
                            type="password"
                        />
                        {errors.current_password && <p className="text-sm text-destructive">{errors.current_password}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Kata Sandi Baru</Label>
                        <Input
                            id="password"
                            ref={passwordInput}
                            value={data.password}
                            placeholder="******"
                            onChange={(e) => setData('password', e.target.value)}
                            type="password"
                        />
                        {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password_confirmation">Konfirmasi Kata Sandi Baru</Label>
                        <Input
                            id="password_confirmation"
                            value={data.password_confirmation}
                            placeholder="******"
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            type="password"
                        />
                        {errors.password_confirmation && <p className="text-sm text-destructive">{errors.password_confirmation}</p>}
                    </div>

                    <Button disabled={processing}>Simpan Kata Sandi</Button>
                </form>
            </CardContent>
        </Card>
    );
}
