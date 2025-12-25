import { useEffect } from "react";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

// Import Shadcn UI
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
import { Checkbox } from "@/components/ui/checkbox"; // Pastikan sudah npx shadcn@latest add checkbox

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset("password");
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route("login"));
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            <CardHeader className="space-y-1 text-center">
                <CardTitle className="text-2xl font-bold">
                    Login Kasir
                </CardTitle>
                <CardDescription>
                    Masukkan email dan password untuk mengakses sistem POS
                </CardDescription>
            </CardHeader>

            <form onSubmit={submit}>
                <CardContent className="grid gap-4">
                    {status && (
                        <div className="mb-4 font-medium text-sm text-green-600">
                            {status}
                        </div>
                    )}

                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="nama@toko.com"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            className={errors.email ? "border-destructive" : ""}
                        />
                        {errors.email && (
                            <p className="text-sm text-destructive">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                            {canResetPassword && (
                                <Link
                                    href={route("password.request")}
                                    className="text-sm text-muted-foreground hover:underline"
                                >
                                    Lupa password?
                                </Link>
                            )}
                        </div>
                        <Input
                            id="password"
                            type="password"
                            placeholder="******"
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            className={
                                errors.password ? "border-destructive" : ""
                            }
                        />
                        {errors.password && (
                            <p className="text-sm text-destructive">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center space-x-2 mt-2">
                        <Checkbox
                            id="remember"
                            checked={data.remember}
                            onCheckedChange={(checked) =>
                                setData("remember", checked)
                            }
                        />
                        <Label
                            htmlFor="remember"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Ingat saya di perangkat ini
                        </Label>
                    </div>
                </CardContent>

                <CardFooter className=" flex flex-col gap-4">
                    <Button
                        type="submit"
                        className="w-full"
                        disabled={processing}
                    >
                        {processing ? "Memproses..." : "Masuk"}
                    </Button>
                    <CardDescription>
                        <Link
                            href={route("register")}
                            className="text-sm text-muted-foreground hover:underline"
                        >
                            Belum punya akun? Register
                        </Link>
                    </CardDescription>
                </CardFooter>
            </form>
        </GuestLayout>
    );
}
