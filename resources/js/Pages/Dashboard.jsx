import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import {
    TrendingUp,
    DollarSign,
    ShoppingCart,
    Users,
    Store,
} from "lucide-react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    XAxis,
    Bar,
    BarChart,
    YAxis,
} from "recharts";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";

import coffeeImg from "@/assets/coffee-img.jpg";

const chartData = [
    { day: "Mon", revenue: 1200000, orders: 45 },
    { day: "Tue", revenue: 1500000, orders: 52 },
    { day: "Wed", revenue: 1100000, orders: 38 },
    { day: "Thu", revenue: 1900000, orders: 65 },
    { day: "Fri", revenue: 2400000, orders: 89 },
    { day: "Sat", revenue: 3200000, orders: 110 },
    { day: "Sun", revenue: 2800000, orders: 95 },
];

const monthlyData = [
    { month: "Jan", revenue: 32000000 },
    { month: "Feb", revenue: 35000000 },
    { month: "Mar", revenue: 41000000 },
    { month: "Apr", revenue: 38000000 },
    { month: "May", revenue: 45000000 },
    { month: "Jun", revenue: 52000000 },
];

const branchComparisonData = [
    { branch: "Sudirman", total: 12500000 },
    { branch: "Dago", total: 9800000 },
    { branch: "Malioboro", total: 8200000 },
    { branch: "Cipaganti", total: 7200000 },
    { branch: "Braga", total: 6500000 },
];

const chartConfig = {
    revenue: {
        label: "Pendapatan",
        color: "hsl(var(--primary))",
    },
    orders: {
        label: "Total Order",
        color: "#8b5e3c",
    },
};

export default function Dashboard({ auth }) {
    const formatIDR = (amount) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formatShortIDR = (value) => {
        if (value >= 1000000) return `${(value / 1000000).toFixed(1)}jt`;
        if (value >= 1000) return `${(value / 1000).toFixed(0)}rb`;
        return value;
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-md leading-tight">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="p-4 md:p-6 space-y-6">
                <Card className="relative h-[150px] md:h-[180px] overflow-hidden border-none shadow-lg group rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 fill-mode-both visible">
                    <div
                        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{
                            backgroundImage: `linear-gradient(to right, rgba(48, 39, 32, 0.9), rgba(53, 40, 30, 0.4)), url(${coffeeImg})`,
                        }}
                    />

                    <CardContent className="relative z-10 h-full flex flex-col justify-center p-6 md:p-10 text-white">
                        <div className="flex items-center gap-4">
                            <div className="space-y-1">
                                <h2 className="text-xl md:text-3xl font-bold tracking-tight">
                                    Selamat Datang,{" "}
                                    <span className="text-amber-200">
                                        {auth.user.name}
                                    </span>
                                    ! ☕
                                </h2>
                                <p className="text-sm md:text-md text-white/80 font-medium max-w-md italic">
                                    "Kopi hari ini, semangat untuk melayani
                                    pelanggan sepenuh hati."
                                </p>
                            </div>
                        </div>

                        <div className="absolute right-6 hidden md:block text-white/100">
                            <Store size={100} strokeWidth={1} />
                        </div>
                    </CardContent>
                </Card>
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    <Card className="shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-100 md:delay-100 fill-mode-both visible">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">
                                Pendapatan Hari Ini
                            </CardTitle>
                            <DollarSign className="w-4 h-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {formatIDR(2800000)}
                            </div>
                            <p className="text-xs text-green-600 flex items-center mt-1">
                                <TrendingUp className="w-3 h-3 mr-1" /> +12%
                                dari kemarin
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200 md:delay-300 fill-mode-both visible">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">
                                Total Order Minggu Ini
                            </CardTitle>
                            <ShoppingCart className="w-4 h-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">494</div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Avg: 70 order / hari
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-300 md:delay-500 fill-mode-both visible">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">
                                Pendapatan Bulan Ini
                            </CardTitle>
                            <Store className="w-4 h-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {formatIDR(45200000)}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Target: {formatIDR(60000000)}
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-400 md:delay-700 fill-mode-both visible">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-sm font-medium">
                                Pelanggan Baru
                            </CardTitle>
                            <Users className="w-4 h-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">+128</div>
                            <p className="text-xs text-green-600 mt-1">
                                +18% dari bulan lalu
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 grid-cols-1 md:grid-cols-7">
                    <Card className="md:col-span-4 shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-400 fill-mode-both visible">
                        <CardHeader>
                            <CardTitle>Tren Penjualan Mingguan</CardTitle>
                            <CardDescription>
                                Visualisasi pendapatan 7 hari terakhir
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-2">
                            <ChartContainer
                                config={chartConfig}
                                className="h-[300px] w-full md:h-full"
                            >
                                <AreaChart
                                    data={chartData}
                                    margin={{ left: 12, right: 12, top: 20 }}
                                >
                                    <CartesianGrid
                                        vertical={false}
                                        strokeDasharray="3 3"
                                    />
                                    <XAxis
                                        dataKey="day"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                    />
                                    <YAxis
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        tickFormatter={formatShortIDR}
                                        fontSize={12}
                                        width={45}
                                        domain={[0, "auto"]}
                                        padding={{ top: 20 }}
                                    />
                                    <ChartTooltip
                                        content={<ChartTooltipContent />}
                                    />
                                    <defs>
                                        <linearGradient
                                            id="fillRevenue"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="5%"
                                                stopColor="#8b5e3c"
                                                stopOpacity={0.3}
                                            />
                                            <stop
                                                offset="95%"
                                                stopColor="#8b5e3c"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>
                                    <Area
                                        dataKey="revenue"
                                        type="natural"
                                        fill="url(#fillRevenue)"
                                        stroke="#8b5e3c"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ChartContainer>
                        </CardContent>
                        <CardFooter>
                            <div className="flex w-full items-start gap-2 text-sm">
                                <div className="flex items-center text-green-600  gap-2 font-medium ">
                                    Naik 5.2% bulan ini{" "}
                                    <TrendingUp className="h-4 w-4" />
                                </div>
                            </div>
                        </CardFooter>
                    </Card>

                    <Card className="md:col-span-3 flex flex-col h-[550px] shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-700 fill-mode-both visible">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold text-coffee-950">
                                Pendapatan Per Cabang
                            </CardTitle>
                            <CardDescription>
                                Performa outlet Kopi POS hari ini
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="flex-1 overflow-y-auto my-4 scrollbar-thin px-4">
                            <div className="space-y-3">
                                {[
                                    {
                                        name: "Cabang Sudirman",
                                        rev: 12500000,
                                    },
                                    {
                                        name: "Cabang Dago",
                                        rev: 9800000,
                                    },
                                    {
                                        name: "Cabang Malioboro",
                                        rev: 8200000,
                                    },
                                    {
                                        name: "Cabang Cipaganti",
                                        rev: 7200000,
                                    },
                                    {
                                        name: "Cabang Braga",
                                        rev: 6500000,
                                    },
                                    {
                                        name: "Cabang Lembang",
                                        rev: 4800000,
                                    },
                                    {
                                        name: "Cabang Sudirman",
                                        rev: 12500000,
                                    },
                                    {
                                        name: "Cabang Dago",
                                        rev: 9800000,
                                    },
                                    {
                                        name: "Cabang Malioboro",
                                        rev: 8200000,
                                    },
                                    {
                                        name: "Cabang Cipaganti",
                                        rev: 7200000,
                                    },
                                    {
                                        name: "Cabang Braga",
                                        rev: 6500000,
                                    },
                                    {
                                        name: "Cabang Lembang",
                                        rev: 4800000,
                                    },
                                ].map((branch, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center p-3 rounded-xl border transition-all hover:bg-slate-50/50 hover:shadow-sm"
                                    >
                                        <div
                                            className={`p-2 rounded-lg bg-coffee/10 mr-3 shrink-0`}
                                        >
                                            <Store
                                                className={`size-10 text-green-600`}
                                            />
                                        </div>

                                        <div className="flex-1 min-w-0 space-y-1">
                                            <p className="text-md font-bold text-coffee-950 truncate">
                                                {branch.name}
                                            </p>
                                            <p className="text-sm font-semibold text-muted-foreground">
                                                {formatIDR(branch.rev)}
                                            </p>
                                        </div>

                                        <div className="text-right ml-4 shrink-0">
                                            <div className="text-sm font-black text-coffee-900">
                                                {(
                                                    (branch.rev / 30500000) *
                                                    100
                                                ).toFixed(1)}
                                                %
                                            </div>
                                            <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                                                Contrib.
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
                    <Card className="shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-800 fill-mode-both visible">
                        <CardHeader>
                            <CardTitle>
                                Perbandingan Pendapatan Cabang
                            </CardTitle>
                            <CardDescription>
                                Total akumulasi pendapatan per outlet
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-6">
                            <ChartContainer
                                config={chartConfig}
                                className="h-[300px] w-full md:h-full"
                            >
                                <BarChart
                                    data={branchComparisonData}
                                    layout="vertical"
                                >
                                    <CartesianGrid horizontal={false} />
                                    <YAxis
                                        dataKey="branch"
                                        type="category"
                                        tickLine={false}
                                        axisLine={false}
                                        className="text-[10px] font-bold"
                                        width={70}
                                    />
                                    <XAxis
                                        type="number"
                                        tickFormatter={formatShortIDR}
                                        fontSize={10}
                                        domain={[0, "auto"]}
                                    />
                                    <ChartTooltip
                                        content={
                                            <ChartTooltipContent hideLabel />
                                        }
                                    />
                                    <Bar
                                        dataKey="total"
                                        fill="#8b5e3c"
                                        radius={[0, 4, 4, 0]}
                                        barSize={32}
                                    />
                                </BarChart>
                            </ChartContainer>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm rounded-md invisible animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-900 fill-mode-both visible">
                        <CardHeader>
                            <CardTitle>Tren Penjualan Bulanan</CardTitle>
                            <CardDescription>
                                Performa bisnis 6 bulan terakhir
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ChartContainer
                                config={chartConfig}
                                className="h-[300px] w-full"
                            >
                                <AreaChart
                                    data={monthlyData}
                                    margin={{ left: 12, right: 12, top: 20 }}
                                >
                                    <CartesianGrid
                                        vertical={false}
                                        strokeDasharray="3 3"
                                    />
                                    <XAxis
                                        dataKey="month"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                    />
                                    <YAxis
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        tickFormatter={formatShortIDR}
                                        fontSize={12}
                                        width={45}
                                        domain={[0, "auto"]}
                                        padding={{ top: 20 }}
                                    />
                                    <ChartTooltip
                                        content={<ChartTooltipContent />}
                                    />
                                    <defs>
                                        <linearGradient
                                            id="fillMonthly"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="5%"
                                                stopColor="#4a3728"
                                                stopOpacity={0.3}
                                            />
                                            <stop
                                                offset="95%"
                                                stopColor="#4a3728"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>
                                    <Area
                                        dataKey="revenue"
                                        type="monotone"
                                        fill="url(#fillMonthly)"
                                        stroke="#4a3728"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ChartContainer>
                        </CardContent>
                        <CardFooter className="flex-col items-start gap-2 text-sm">
                            <div className="flex gap-2 font-medium leading-none text-green-600 ">
                                Peningkatan 15% dari kuartal sebelumnya{" "}
                                <TrendingUp className="h-4 w-4" />
                            </div>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
