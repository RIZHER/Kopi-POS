<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    public function definition(): array
    {
        $products = [
            'Espresso', 'Americano', 'Caffe Latte', 'Cappuccino', 'Caramel Macchiato',
            'Matcha Latte', 'Chocolate Ice', 'Red Velvet', 'Croissant', 'French Fries',
            'Nasi Goreng KopiPOS', 'Sandwich', 'Brownies', 'Affogato'
        ];

        $costPrice = $this->faker->numberBetween(10000, 25000);

        return [
            'category_id' => Category::all()->random()->id,
            'barcode' => $this->faker->unique()->ean13(),
            'name' => $this->faker->randomElement($products) . ' ' . $this->faker->word(),
            'image' => null,
            'cost_price' => $costPrice,
            'price' => $costPrice + $this->faker->numberBetween(15000, 30000),
            'stock' => $this->faker->numberBetween(10, 100),
            'minimum_stock' => 5,
        ];
    }
}
