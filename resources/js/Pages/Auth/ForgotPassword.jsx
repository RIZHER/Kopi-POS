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

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({ email: "" });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.email"));
    };

    return (
        <GuestLayout>
            <Head title="Lupa Password" />
            <CardHeader>
                <CardTitle>Lupa Password?</CardTitle>
                <CardDescription>
                    Masukkan email Anda dan kami akan mengirimkan link reset
                    password.
                </CardDescription>
            </CardHeader>
            <form onSubmit={submit}>
                <CardContent>
                    {status && (
                        <div className="mb-4 font-medium text-sm text-green-600">
                            {status}
                        </div>
                    )}
                    <Input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        placeholder="Email anda..."
                        required
                    />
                    {errors.email && (
                        <p className="text-sm text-destructive mt-2">
                            {errors.email}
                        </p>
                    )}
                </CardContent>
                <CardFooter>
                    <Button className="w-full" disabled={processing}>
                        Kirim Link Reset
                    </Button>
                </CardFooter>
            </form>
        </GuestLayout>
    );
}
