import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

export function timed<T>(label: string, fn: () => T): T {
    const start = performance.now();
    const result = fn();
    console.log(`Runtime Performance ${label}: ${(performance.now() - start).toFixed(3)} ms`);
    return result;
}

export async function readInput(year: number, day: number): Promise<string> {
    const session = process.env.AOC_SESSION;

    if (!session || !year || !day) {
        console.error("Missing AOC_SESSION .env, year or day");
        process.exit(1);
    }

    const dir = `${year}/day-${String(day).padStart(2, "0")}`;
    const file = `${dir}/input.txt`;
    if (existsSync(file)) {
        return readFileSync(file, "utf-8");
    }

    const res = await fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
        headers: {
            cookie: `session=${session}`,
            "user-agent": "github.com/moritz-grimm/advent-of-code by m.grimm.dev@icloud.com",
        },
    });
    const input = await res.text();
    if (!res.ok) throw new Error(`${res.status}: ${input}`);

    mkdirSync(dir, { recursive: true });
    writeFileSync(file, input);
    return input;
}
