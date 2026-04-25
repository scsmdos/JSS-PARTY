<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create Default Admin if doesn't exist
        $admin = \App\Models\Admin::first();
        if (!$admin) {
            \App\Models\Admin::create([
                'name' => 'JSS Admin',
                'email' => 'jharkhandsevashakti@gmail.com',
                'password' => \Hash::make('Ranchi@2026'),
                'role' => 'super_admin',
            ]);
        } else {
            $admin->update([
                'name' => 'JSS Admin',
                'email' => 'jharkhandsevashakti@gmail.com',
                'password' => \Hash::make('Ranchi@2026'),
            ]);
        }
    }
}
