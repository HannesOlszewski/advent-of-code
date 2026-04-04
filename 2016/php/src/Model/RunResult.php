<?php

namespace App\Model;

class RunResult
{
    public function __construct(
        public readonly string $output,
        public readonly bool $success = true,
    ) {}
}
