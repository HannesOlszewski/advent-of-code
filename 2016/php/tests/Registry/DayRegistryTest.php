<?php

namespace App\Tests\Registry;

use App\Day\DayInterface;
use App\Day\DayOne;
use App\Registry\DayRegistry;
use PHPUnit\Framework\Attributes\CoversClass;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;

#[CoversClass(DayRegistry::class)]
class DayRegistryTest extends KernelTestCase
{
    public function testGetDays(): void
    {
        /** @var DayRegistry $registry */
        $registry = static::getContainer()->get(DayRegistry::class);

        $days = $registry->getDays();

        self::assertArrayNotHasKey(0, $days);
        self::assertArrayHasKey(1, $days);
        self::assertInstanceOf(DayOne::class, $days[1]);
    }

    public function testGetOne(): void
    {
        /** @var DayRegistry $registry */
        $registry = static::getContainer()->get(DayRegistry::class);

        self::assertNull($registry->getOne(0));
        self::assertInstanceOf(DayInterface::class, $registry->getOne(1));
        self::assertInstanceOf(DayOne::class, $registry->getOne(1));
    }
}
