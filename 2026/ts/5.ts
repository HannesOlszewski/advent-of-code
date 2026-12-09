export function partOne(input: string): string {
  const possibleTimes = new Set<number>();
  const buttons = parseInput(input);
  const runs = buttons.flatMap(it => [{ remaining: 1, next: it, machine: new FancyMicrowave() }, { remaining: 2, next: it, machine: new FancyMicrowave() }, { remaining: 3, next: it, machine: new FancyMicrowave() }]);

  while (runs.length > 0) {
    const run = runs.pop()!;
    run.machine.press(run.next);
    possibleTimes.add(run.machine.time);

    if (run.remaining > 1) {
      const newRemaining = run.remaining - 1;

      for (const button of buttons) {
        runs.push({ remaining: newRemaining, next: button, machine: new FancyMicrowave(run.machine.time) });
      }
    }
  }

  return possibleTimes.values().reduce((prev, current) => prev + current, 0).toString();
}

function parseInput(input: string): FancyMicrowaveButton[] {
  return input.split(" ").map((part): FancyMicrowaveButton => {
    if (part.includes("[oct]")) {
      return { type: "oct" };
    }
    if (part.includes("[bksp]")) {
      return { type: "bksp" };
    }
    if (part.includes("*")) {
      return { type: "multiply", val: Number.parseInt(part.substring(2, part.length - 1)) };
    }
    if (part.includes("/")) {
      return { type: "divide", val: Number.parseInt(part.substring(2, part.length - 1)) };
    }
    if (part.includes("->")) {
      return { type: "replace", oldVal: Number.parseInt(part.substring(1, part.indexOf("-"))), newVal: Number.parseInt(part.substring(part.indexOf(">") + 1, part.length - 1)) };
    }
    return { type: "append", val: Number.parseInt(part.substring(1, part.length - 1)) };
  });
}

type FancyMicrowaveButton = {
  type: "oct" | "bksp";
} | {
  type: "append" | "multiply" | "divide";
  val: number;
} | {
  type: "replace";
  oldVal: number;
  newVal: number;
};

class FancyMicrowave {
  public time;

  public constructor(time: number = 0) {
    this.time = time;
  }

  public press(button: FancyMicrowaveButton): boolean {
    const timeBefore = this.time;

    switch (button.type) {
      case "oct": this.oct(); break;
      case "bksp": this.bksp(); break;
      case "append": this.append(button.val); break;
      case "multiply": this.multiply(button.val); break;
      case "divide": this.divide(button.val); break;
      case "replace": this.replace(button.oldVal, button.newVal); break;
    }

    if (this.time >= 10_000) {
      this.time = timeBefore;
      return false;
    }

    return true;
  }

  private append(val: number) {
    if (this.time === 0) {
      this.time = val;
    } else {
      this.time = this.time * 10 + val;
    }
  }

  private multiply(val: number) {
    this.time *= val;
  }

  private divide(val: number) {
    this.time = Math.floor(this.time / val);
  }

  private replace(oldVal: number, newVal: number) {
    this.time = Number.parseInt(this.time.toString().replaceAll(oldVal.toString(), newVal.toString()), 10);
  }

  private oct() {
    this.time = Number.parseInt(this.time.toString(8), 10);
  }

  private bksp() {
    this.time = Math.floor(this.time / 10);
  }
}

export function partTwo(input: string): string {
  const possibleTimes = new Set<number>();
  const buttons = parseInput(input);
  const runs = buttons.map(it => ({ next: it, machine: new FancyMicrowave() }));
  const reachedStatesAfterButtonPress = new Map<FancyMicrowaveButton, Set<number>>();

  for (const button of buttons) {
    reachedStatesAfterButtonPress.set(button, new Set());
  }

  while (runs.length > 0) {
    const run = runs.pop()!;
    if (!run.machine.press(run.next) || reachedStatesAfterButtonPress.get(run.next)!.has(run.machine.time)) {
      continue;
    }
    possibleTimes.add(run.machine.time);
    reachedStatesAfterButtonPress.get(run.next)!.add(run.machine.time);

    for (const button of buttons) {
      runs.push({ next: button, machine: new FancyMicrowave(run.machine.time) });
    }
  }

  return possibleTimes.values().reduce((prev, current) => prev + current, 0).toString();
}

