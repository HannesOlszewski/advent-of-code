<?php

namespace App\Tests\Storage;

use App\Day\DayInterface;
use App\Exception\InputNotReadableException;
use App\Storage\DayInputStorage;
use PHPUnit\Framework\Attributes\CoversClass;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Filesystem\Exception\IOException;
use Symfony\Component\Filesystem\Filesystem;

#[CoversClass(DayInputStorage::class)]
class DayInputStorageTest extends KernelTestCase
{
    public function testHasInputForDay(): void
    {
        /** @var DayInputStorage $storage */
        $storage = static::getContainer()->get(DayInputStorage::class);

        $mockFilesystem = $this->createStub(Filesystem::class);
        $mockFilesystem->method('exists')->willReturn(true, false);
        $storage->setFilesystem($mockFilesystem);

        $mockDay = $this->createStub(DayInterface::class);

        self::assertTrue($storage->hasInputForDay($mockDay));
        self::assertFalse($storage->hasInputForDay($mockDay));
    }

    public function testGetInputForDayWithExistingFile(): void
    {
        /** @var DayInputStorage $storage */
        $storage = static::getContainer()->get(DayInputStorage::class);

        $mockFilesystem = $this->createStub(Filesystem::class);
        $mockFilesystem->method('exists')->willReturn(true);
        $mockFilesystem->method('readFile')->willReturn('foo');
        $storage->setFilesystem($mockFilesystem);

        $mockDay = $this->createStub(DayInterface::class);

        self::assertSame('foo', $storage->getInputForDay($mockDay));
    }

    public function testGetInputForDayWithNonExistingFile(): void
    {
        /** @var DayInputStorage $storage */
        $storage = static::getContainer()->get(DayInputStorage::class);

        $mockFilesystem = $this->createStub(Filesystem::class);
        $mockFilesystem->method('exists')->willReturn(false);
        $mockFilesystem->method('readFile')->willReturn('foo');
        $storage->setFilesystem($mockFilesystem);

        $mockDay = $this->createStub(DayInterface::class);

        $this->expectException(InputNotReadableException::class);
        $storage->getInputForDay($mockDay);
    }

    public function testGetInputForDayWithIoIssues(): void
    {
        /** @var DayInputStorage $storage */
        $storage = static::getContainer()->get(DayInputStorage::class);

        $mockFilesystem = $this->createStub(Filesystem::class);
        $mockFilesystem->method('exists')->willReturn(true);
        $mockFilesystem->method('readFile')->willThrowException(new IOException('io issues'));
        $storage->setFilesystem($mockFilesystem);

        $mockDay = $this->createStub(DayInterface::class);

        $this->expectException(InputNotReadableException::class);
        $storage->getInputForDay($mockDay);
    }

    public function testSetInputForDaySuccessfully(): void
    {
        /** @var DayInputStorage $storage */
        $storage = static::getContainer()->get(DayInputStorage::class);

        $mockFilesystem = $this->createMock(Filesystem::class);
        $mockFilesystem->expects($this->once())->method('dumpFile');
        $storage->setFilesystem($mockFilesystem);

        $mockDay = $this->createStub(DayInterface::class);

        $storage->setInputForDay($mockDay, 'foo');
    }

    public function testSetInputForDayWithIoIssues(): void
    {
        /** @var DayInputStorage $storage */
        $storage = static::getContainer()->get(DayInputStorage::class);

        $mockFilesystem = $this->createStub(Filesystem::class);
        $mockFilesystem->method('dumpFile')->willThrowException(new IOException('io issues'));
        $storage->setFilesystem($mockFilesystem);

        $mockDay = $this->createStub(DayInterface::class);

        $this->expectException(InputNotReadableException::class);
        $storage->setInputForDay($mockDay, 'foo');
    }
}
