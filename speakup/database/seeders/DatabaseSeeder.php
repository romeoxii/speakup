<?php

namespace Database\Seeders;

use App\Models\Concern;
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
        $hr = User::factory()->setHr()->create([
            'name' => 'Admin',
            'email' => 'admin@ebis.com',
            'password' => 'Admin123!',
        ]);

        $employee1 = User::factory()->create([
            'name' => 'Employee1',
            'email' => 'employee@ebis.com',
            'password' => 'Employee123!',
        ]);

        $employee2 = User::factory()->create([
            'name' => 'Employee2',
            'email' => 'employee2@ebis.com',
            'password' => 'Employee123!',
        ]);

        Concern::factory()->create([
            'user_id' => $employee1->id,
            'title' => 'Unsafe working conditions in the warehouse',
            'body' => 'The shelving units in aisle 4 have been leaning since last week. I reported it to the supervisor but nothing has been done. I am worried someone will get hurt if it collapses.',
        ]);

        Concern::factory()->create([
            'user_id' => $employee1->id,
            'title' => 'Unpaid overtime hours',
            'body' => 'I have been working an extra hour each day for the past month but my timesheet only reflects the standard 8-hour shifts. I have spoken with my manager about this but the issue has not been resolved.',
        ]);

        Concern::factory()->create([
            'user_id' => $employee2->id,
            'title' => 'Inappropriate comments from team lead',
            'body' => 'During team meetings my lead regularly makes dismissive comments about my work in front of others. It has created a hostile environment and I am no longer comfortable speaking up in those meetings.',
        ]);

        Concern::factory()->create([
            'user_id' => $employee2->id,
            'title' => 'Request for schedule adjustment',
            'body' => 'I have been requesting a slightly earlier start time to accommodate my childcare responsibilities. Other team members have been allowed similar flexibility, so I would like to understand why my requests keep being denied.',
        ]);
    }
}
