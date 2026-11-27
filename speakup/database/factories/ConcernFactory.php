<?php

namespace Database\Factories;

use App\Models\Concern;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;
use App\Enums\ConcernStatus;

/**
 * @extends Factory<Concern>
 */
class ConcernFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'title' => fake()->sentence(6),
            'body' => fake()->paragraph(3),
            'status' => ConcernStatus::Pending,
        ];
    }

    public function reviewed(User $reviewer): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => ConcernStatus::Reviewed,
            'reviewed_by' => $reviewer->id,
            'reviewed_at' => fake()->dateTimeBetween('-1 month', 'now'),
        ]);
    }

    public function dismissed(User $reviewer): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => ConcernStatus::Dismissed,
            'reviewed_by' => $reviewer->id,
            'reviewed_at' => fake()->dateTimeBetween('-1 month', 'now'),
        ]);
    }
}
