<?php

namespace App\Registry;

use App\Day\DayInterface;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

class DayRegistry
{
    /** @var DayInterface[] */
    private array $days = [];

    /**
     * @param iterable<DayInterface> $days
     */
    public function __construct(
        #[AutowireIterator(DayInterface::class)]
        iterable $days,
    ) {
        /** @var DayInterface $day */
        foreach ($days as $day) {
            $this->days[$day->getDayNumber()] = $day;
        }

        ksort($this->days);
    }

    /**
     * @return DayInterface[] all configured day implementations, indexed by their day number. thus the keys start at 1.
     */
    public function getDays(): array
    {
        return $this->days;
    }

    public function getOne(int $dayNumber): ?DayInterface
    {
        return $this->days[$dayNumber] ?? null;
    }
}
