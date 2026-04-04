<?php

namespace App\Runner;

use App\Day\DayInterface;
use App\Model\RunResult;
use App\Storage\DayInputStorage;

class DayRunner
{
    public function __construct(
        private readonly DayInputStorage $inputStorage,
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

        return $results;
    }
}
