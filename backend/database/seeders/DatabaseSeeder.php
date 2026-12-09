<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name' => 'Aditya Rahman',
                'email' => 'aditya.rahman@plant-ops.id',
                'password' => Hash::make('demo1234'),
            ],
            [
                'name' => 'Nadia Putri',
                'email' => 'nadia.putri@plant-ops.id',
                'password' => Hash::make('demo1234'),
            ],
            [
                'name' => 'System Admin',
                'email' => 'admin@plant-ops.id',
                'password' => Hash::make('demo1234'),
            ],
        ];

        foreach ($users as $u) {
            User::updateOrCreate(['email' => $u['email']], $u);
        }

        $this->call([
            ProductionRecordSeeder::class,
        ]);
    }
}
