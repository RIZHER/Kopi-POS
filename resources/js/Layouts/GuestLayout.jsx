import { Link } from "@inertiajs/react";
import bgLogin from "@/assets/bg-login.jpg";

export default function Guest({ children }) {
    return (
        <div
            className="min-h-screen flex flex-col relative bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${bgLogin})` }}
        >
            <div className="flex-grow flex flex-col items-center justify-center z-10 p-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-forwards">
                <div className="w-full sm:max-w-md md:px-8 md:py-10 bg-white/95 shadow-2xl overflow-hidden rounded-xl border border-white/20">
                    {children}
                </div>
            </div>

            <footer className="relative z-20 w-full py-6 backdrop-blur-sm text-center text-gray-300 text-sm">
                <div className="max-w-7xl mx-auto px-4">
                    © 2025 Kopi POS System. Built for high-performance barista.
                </div>
            </footer>
        </div>
    );
}
