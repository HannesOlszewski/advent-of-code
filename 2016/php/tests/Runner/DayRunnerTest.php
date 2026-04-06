<?php

namespace App\Tests\Runner;

use App\Day\DayInterface;
use App\Exception\InputNotReadableException;
use App\Model\RunResult;
use App\Runner\DayRunner;
use App\Storage\DayInputStorage;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Cache\Adapter\ArrayAdapter;

#[CoversClass(DayRunner::class)]
class DayRunnerTest extends TestCase
{
    public function testRunWithFullSuccessResults(): void
    {
        $mockInputStorage = $this->createStub(DayInputStorage::class);
        $runner = new DayRunner($mockInputStorage, new ArrayAdapter());

        $mockDay = $this->createStub(DayInterface::class);
        $mockDay->method('partOne')->willReturn('foo');
        $mockDay->method('partTwo')->willReturn('bar');

        $results = $runner->run($mockDay);

        self::assertCount(2, $results);
        self::assertSame('foo', $results[0]->output);
        self::assertTrue($results[0]->success);
        self::assertSame('bar', $results[1]->output);
        self::assertTrue($results[1]->success);
    }

    public function testRunWithFailingResults(): void
    {
        $mockInputStorage = $this->createStub(DayInputStorage::class);
        $runner = new DayRunner($mockInputStorage, new ArrayAdapter());

        $mockDay1 = $this->createStub(DayInterface::class);
        $mockDay1->method('partOne')->willReturn('foo');
        $mockDay1->method('partTwo')->willThrowException(new \RuntimeException('bar exception'));
        $mockDay2 = $this->createStub(DayInterface::class);
        $mockDay2->method('partOne')->willThrowException(new \RuntimeException('foo exception'));
        $mockDay2->method('partTwo')->willReturn('bar');
        $mockDay3 = $this->createStub(DayInterface::class);
        $mockDay3->method('partOne')->willThrowException(new \RuntimeException('foo exception'));
        $mockDay3->method('partTwo')->willThrowException(new \RuntimeException('bar exception'));

        $results1 = $runner->run($mockDay1);
        $results2 = $runner->run($mockDay2);
        $results3 = $runner->run($mockDay3);

        self::assertCount(2, $results1);
        self::assertSame('foo', $results1[0]->output);
        self::assertTrue($results1[0]->success);
        self::assertSame('bar exception', $results1[1]->output);
        self::assertFalse($results1[1]->success);

        self::assertCount(2, $results2);
        self::assertSame('foo exception', $results2[0]->output);
        self::assertFalse($results2[0]->success);
        self::assertSame('bar', $results2[1]->output);
        self::assertTrue($results2[1]->success);

        self::assertCount(2, $results3);
        self::assertSame('foo exception', $results3[0]->output);
        self::assertFalse($results3[0]->success);
        self::assertSame('bar exception', $results3[1]->output);
        self::assertFalse($results3[1]->success);
    }

    public function testRunWithNoInput(): void
    {
        $mockInputStorage = $this->createStub(DayInputStorage::class);
        $mockInputStorage->method('hasInputForDay')->willReturn(false);
        $mockInputStorage->method('getInputForDay')->willThrowException(new InputNotReadableException('no input'));
        $runner = new DayRunner($mockInputStorage, new ArrayAdapter());

        $mockDay = $this->createStub(DayInterface::class);

        $results = $runner->run($mockDay);

        self::assertCount(2, $results);
        self::assertSame('no input', $results[0]->output);
        self::assertFalse($results[0]->success);
        self::assertSame('no input', $results[1]->output);
        self::assertFalse($results[1]->success);
    }

    public function testRunSavesRunResults(): void
    {
        $mockInputStorage = $this->createStub(DayInputStorage::class);
        $runner = new DayRunner($mockInputStorage, new ArrayAdapter());

        $mockDay = $this->createStub(DayInterface::class);
        $mockDay->method('getDayNumber')->willReturn(0);
        $mockDay->method('partOne')->willReturn('foo');
        $mockDay->method('partTwo')->willReturn('bar');

        $resultsFromRun = $runner->run($mockDay);
        $resultsFromPreviousRunGetter = $runner->getPreviousRunResults($mockDay);

        self::assertNotNull($resultsFromPreviousRunGetter);
        self::assertArraysAreEqualIgnoringOrder($resultsFromRun, $resultsFromPreviousRunGetter);
    }

    public function testHasNoPreviousRunResultsWhenDayWasNotRunYet(): void
    {
        $mockInputStorage = $this->createStub(DayInputStorage::class);
        $runner = new DayRunner($mockInputStorage, new ArrayAdapter());

        $mockDay = $this->createStub(DayInterface::class);
        $mockDay->method('getDayNumber')->willReturn(0);
        $mockDay->method('partOne')->willReturn('foo');
        $mockDay->method('partTwo')->willReturn('bar');

        self::assertNull($runner->getPreviousRunResults($mockDay));
    }
}
