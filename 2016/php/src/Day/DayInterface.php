<?php

namespace App\Day;

use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag]
interface DayInterface
{
    public function partOne(string $input): string;

    public function partTwo(string $input): string;

    public function getDayNumber(): int;
}
