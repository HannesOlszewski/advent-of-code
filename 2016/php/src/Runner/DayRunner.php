<?php

namespace App\Runner;

use App\Day\DayInterface;
use App\Model\RunResult;
use App\Storage\DayInputStorage;
use Psr\Cache\CacheItemPoolInterface;

class DayRunner
{
    public function __construct(
        private readonly DayInputStorage $inputStorage,
        private readonly CacheItemPoolInterface $cache,
    ) {}

    /**
     * @return RunResult[] a result for each executed part, e.g. [0 => part one, 1 => part two]
     */
    public function run(DayInterface $day): array
    {
        try {
            $input = $this->inputStorage->getInputForDay($day);
        } catch (\Throwable $e) {
            return [new RunResult($e->getMessage(), false), new RunResult($e->getMessage(), false)];
        }

        /** @var RunResult[] $results */
        $results = [];

        try {
            $result = $day->partOne($input);
            $results[] = new RunResult($result);
        } catch (\Throwable $e) {
            $results[] = new RunResult($e->getMessage(), false);
        }

        try {
            $result = $day->partTwo($input);
            $results[] = new RunResult($result);
        } catch (\Throwable $e) {
            $results[] = new RunResult($e->getMessage(), false);
        }

        $this->saveRunResultsForDay($day, $results);

        return $results;
    }

    /**
     * @param RunResult[] $results
     */
    private function saveRunResultsForDay(DayInterface $day, array $results): void
    {
        $cacheKey = self::buildCacheKeyForDay($day);
        $cacheItem = $this->cache->getItem($cacheKey);
        $cacheItem->set($results);
        $this->cache->save($cacheItem);
    }

    /**
     * @return RunResult[]|null
     */
    public function getPreviousRunResults(DayInterface $day): ?array
    {
        $cacheKey = self::buildCacheKeyForDay($day);
        $cacheItem = $this->cache->getItem($cacheKey);

        if (!$cacheItem->isHit()) {
            return null;
        }

        $results = $cacheItem->get();

        if (!self::isValidRunResults($results)) {
            // don't want to keep invalid results in cache
            $this->cache->deleteItem($cacheKey);

            return null;
        }

        /** @var RunResult[] $results */
        return $results;
    }

    private static function isValidRunResults(mixed $results): bool
    {
        return \is_array($results) && 2 === count($results) && array_all($results, static fn($v) => $v instanceof RunResult);
    }

    private static function buildCacheKeyForDay(DayInterface $day): string
    {
        $dayNumber = $day->getDayNumber();

        return "day-$dayNumber-results";
    }
}
