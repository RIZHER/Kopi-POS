<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Faker\Factory as Faker;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create('id_ID');

        // 1. Seed Categories
        $categories = ['Coffee', 'Non-Coffee', 'Snack', 'Heavy Meal', 'Dessert', 'Beans'];
        foreach ($categories as $cat) {
            DB::table('categories')->insert([
                'name' => $cat,
                'slug' => Str::slug($cat),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
        $categoryIds = DB::table('categories')->pluck('id')->toArray();

        // 2. Seed Units (PENTING: Tambahkan ini agar unit_id tersedia)
        $units = ['Cup', 'Pcs', 'Gram', 'Bottle', 'Box'];
        foreach ($units as $u) {
            DB::table('units')->insert([
                'name' => $u,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
        $unitIds = DB::table('units')->pluck('id')->toArray();

        // 3. Seed Products
        $productNames = ['Espresso', 'Americano', 'Latte', 'Cappuccino', 'Matcha', 'Brownies', 'Croissant'];
        for ($i = 0; $i < 50; $i++) {
            $costPrice = $faker->numberBetween(10000, 25000);
            DB::table('products')->insert([
                'category_id' => $faker->randomElement($categoryIds),
                'unit_id' => $faker->randomElement($unitIds), // SEKARANG SUDAH ADA UNIT_ID
                'barcode' => $faker->unique()->ean13(),
                'name' => $faker->randomElement($productNames) . ' ' . $faker->word(),
                'image' => null,
                'cost_price' => $costPrice,
                'price' => $costPrice + $faker->numberBetween(15000, 30000),
                'stock' => $faker->numberBetween(10, 100),
                'minimum_stock' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        // 4. Seed Users
        // for ($i = 0; $i < 5; $i++) {
        //     DB::table('users')->insert([
        //         'name' => $faker->name,
        //         'email' => $faker->unique()->safeEmail,
        //         'password' => Hash::make('password'),
        //         'created_at' => now(),
        //         'updated_at' => now(),
        //     ]);
        // }
    }
}
