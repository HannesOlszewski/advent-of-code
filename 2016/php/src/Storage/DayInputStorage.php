<?php

namespace App\Storage;

use App\Day\DayInterface;
use App\Exception\InputNotReadableException;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Filesystem\Exception\IOException;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Filesystem\Path;

class DayInputStorage
{
    private const string INPUT_FILE_EXTENSION = ".txt";

    public function __construct(
        #[Autowire('%kernel.project_dir%/../inputs')]
        private string $inputsDir,
        private Filesystem $filesystem,
        private LoggerInterface $logger,
    ) {}

    public function hasInputForDay(DayInterface $day): bool
    {
        $path = $this->buildInputFilePath($day);

        return $this->filesystem->exists($path);
    }

    /**
     * @throws InputNotReadableException when input for the day cannot be found or read
     */
    public function getInputForDay(DayInterface $day): string
    {
        if (!$this->hasInputForDay($day)) {
            throw new InputNotReadableException(\sprintf("Input for day %d does not exist", $day->getDayNumber()));
        }

        $path = $this->buildInputFilePath($day);

        try {
            return $this->filesystem->readFile($path);
        } catch (IOException $exception) {
            $this->logger->error(\sprintf("Input at %s for day %d could not be read: %s", $path, $day->getDayNumber(), $exception->getMessage()));

            throw new InputNotReadableException(\sprintf("Input for day %d is not readable", $day->getDayNumber()));
        }
    }

    /**
     * @throws InputNotReadableException when the input cannot be written
     */
    public function setInputForDay(DayInterface $day, string $input): void
    {
        $path = $this->buildInputFilePath($day);

        try {
            $this->filesystem->dumpFile($path, $input);
        } catch (IOException $exception) {
            $this->logger->error(\sprintf("Input at %s for day %d could not be written: %s", $path, $day->getDayNumber(), $exception->getMessage()));

            throw new InputNotReadableException(\sprintf("Input for day %d is not writeable", $day->getDayNumber()));
        }
    }

    private function buildInputFilePath(DayInterface $day): string
    {
        $dayNumber = $day->getDayNumber();
        $dayFilename = $dayNumber . self::INPUT_FILE_EXTENSION;

        return Path::join($this->inputsDir, $dayFilename);
    }

    public function setFilesystem(Filesystem $filesystem): void
    {
        $this->filesystem = $filesystem;
    }
}
