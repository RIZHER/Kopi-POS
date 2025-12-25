import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});
    const submit = (e) => {
        e.preventDefault();
        post(route("verification.send"));
    };

    return (
        <GuestLayout>
            <Head title="Verifikasi Email" />
            <CardHeader>
                <CardTitle>Verifikasi Email Anda</CardTitle>
                <CardDescription>
                    Terima kasih telah mendaftar! Silakan cek email Anda untuk
                    melakukan verifikasi akun.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {status === "verification-link-sent" && (
                    <div className="text-sm font-medium text-green-600">
                        Link verifikasi baru telah dikirim ke email Anda.
                    </div>
                )}
            </CardContent>
            <CardFooter className="flex justify-between">
                <form onSubmit={submit}>
                    <Button disabled={processing}>Kirim Ulang Email</Button>
                </form>
                <Link
                    href={route("logout")}
                    method="post"
                    as="button"
                    className="text-sm text-muted-foreground hover:underline"
                >
                    Log Out
                </Link>
            </CardFooter>
        </GuestLayout>
    );
}
