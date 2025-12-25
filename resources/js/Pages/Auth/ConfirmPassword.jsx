import { useEffect } from "react";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: "",
    });
    useEffect(() => {
        return () => {
            reset("password");
        };
    }, []);
    const submit = (e) => {
        e.preventDefault();
        post(route("password.confirm"));
    };

    return (
        <GuestLayout>
            <Head title="Konfirmasi Password" />

            <CardHeader>
                <CardTitle>Konfirmasi Keamanan</CardTitle>
                <CardDescription>
                    Ini adalah area aman. Silakan konfirmasi password Anda
                    sebelum melanjutkan.
                </CardDescription>
            </CardHeader>
            <form onSubmit={submit}>
                <CardContent>
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                        required
                    />
                    {errors.password && (
                        <p className="text-sm text-destructive mt-2">
                            {errors.password}
                        </p>
                    )}
                </CardContent>
                <CardFooter>
                    <Button className="w-full" disabled={processing}>
                        Konfirmasi
                    </Button>
                </CardFooter>
            </form>
        </GuestLayout>
    );
}
