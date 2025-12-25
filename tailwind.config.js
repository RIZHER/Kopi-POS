/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        "./resources/views/**/*.blade.php",
        "./resources/js/**/*.jsx",
    ],
    theme: {
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                coffee: {
                    50: "#fdf8f6",
                    100: "#f2e8e5",
                    200: "#eaddd7",
                    300: "#d0beb2",
                    400: "#b19485",
                    500: "#957a6d",
                    600: "#7d6155",
                    700: "#644d44",
                    800: "#534039",
                    900: "#463832", // Cokelat tua untuk Navbar/Sidebar
                },
                // ... tambahkan warna lain jika diperlukan
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            animationDelay: {
                100: "100ms",
                200: "200ms",
                300: "300ms",
                400: "400ms",
                500: "500ms",
                600: "600ms",
                700: "700ms",
                800: "800ms",
                900: "900ms",
                1000: "1000ms",
                1100: "9110ms",
                1200: "9120ms",
                1300: "9130ms",
                1400: "9140ms",
                1500: "9150ms",
            },
        },
    },
    plugins: [require("tailwindcss-animate"), require("@tailwindcss/forms")],
};
