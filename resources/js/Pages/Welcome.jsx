import { Link, Head } from "@inertiajs/react";
import bgLogin from "@/assets/bg-login.jpg";
import { Button } from "@/components/ui/button";
import logoKopiPos from "@/assets/logo.png";

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />

            <div className="relative min-h-screen w-full overflow-hidden font-sans selection:bg-primary selection:text-primary-foreground">
                {/* Background Image with Overlay */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
                    style={{ backgroundImage: `url(${bgLogin})` }}
                />
                <div className="absolute inset-0 z-10 bg-black/60 backdrop-blur-[2px]" />

                {/* Navigation */}
                <nav className="relative z-20 flex items-center justify-between px-6 md:px-12">
                    <img
                        src={logoKopiPos}
                        alt="Logo Kopi POS"
                        className="h-40 w-40 object-contain rounded-full"
                    />

                    <div className="flex items-center gap-1 md:gap-4">
                        {auth.user ? (
                            <Link href={route("dashboard")}>
                                <Button className="rounded-full px-6 shadow-lg shadow-primary/20">
                                    Buka Dashboard
                                </Button>
                            </Link>
                        ) : (
                            <>
                                <Link href={route("login")}>
                                    <Button
                                        variant="outline"
                                        className="rounded-full bg-transparent text-white border-white/30 hover:bg-white/10 w-full sm:w-auto"
                                    >
                                        Masuk
                                    </Button>
                                </Link>
                                <Link href={route("register")}>
                                    <Button className="rounded-full px-6 shadow-lg shadow-primary/20">
                                        Daftar
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* Hero Content */}
                <main className="relative z-20 flex flex-col items-center justify-center px-6 text-center md:pt-4">
                    <div className="max-w-3xl space-y-6">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-sm font-medium backdrop-blur-md">
                            Sistem Kasir Modern untuk Coffee Shop
                        </span>

                        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
                            Kelola Kedai Kopi Anda <br />
                            <span className="text-primary italic">
                                Lebih Cerdas & Cepat.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                            Mulai dari manajemen stok otomatis hingga laporan
                            penjualan real-time. Dirancang khusus untuk
                            pengalaman kasir yang mulus dan estetis.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                            <Link href={route("login")}>
                                <Button
                                    size="lg"
                                    className="h-14 px-10 text-lg rounded-full"
                                >
                                    Coba Gratis Sekarang
                                </Button>
                            </Link>
                            <Button
                                size="lg"
                                variant="outline"
                                className="h-14 px-10 text-lg rounded-full bg-transparent text-white border-white/30 hover:bg-white/10"
                            >
                                Lihat Demo
                            </Button>
                        </div>
                    </div>

                    {/* Feature Highlight */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full max-w-5xl">
                        {[
                            {
                                title: "Manajemen Stok",
                                desc: "Pantau biji kopi & inventori secara akurat.",
                            },
                            {
                                title: "Laporan Detail",
                                desc: "Data penjualan harian dalam genggaman.",
                            },
                            {
                                title: "Multi-Pembayaran",
                                desc: "QRIS, Tunai, hingga Debit dalam satu sistem.",
                            },
                        ].map((feature, i) => (
                            <div
                                key={i}
                                className="p-6 rounded-2xl bg-white/15 md:bg-white/5 border border-white/10 backdrop-blur-lg text-left md:hover:bg-white/10 transition-colors"
                            >
                                <h3 className="text-white font-semibold text-lg">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 mt-2 text-sm">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </main>

                <footer className="relative z-20 mt-20 py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 text-gray-500 text-sm text-center">
                    <div>© 2025 Kopi POS System.</div>
                    <div className="hidden md:block">•</div>
                    <div>Built for high-performance barista.</div>
                </footer>
            </div>
        </>
    );
}
