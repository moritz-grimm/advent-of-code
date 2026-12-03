import { readFileSync } from "node:fs";

function solvePart1(input: string): number {
    const start = performance.now();
    let count = 0;
    let dial = 50;
    const instructions = parseInput(input);

    for (const instruction of instructions) {
        if (instruction.dir === "R") {
            dial = (dial + instruction.value) % 100;
        } else {
            dial = (dial - instruction.value + 100) % 100;
        }

        if (dial === 0) {
            count++;
        }
    }

    const end = performance.now();
    console.log(`Runtime Part 1: ${(end - start).toFixed(2)} ms`);

    return count;
}

function solvePart2(input: string): number {
    const start = performance.now();
    let count = 0;
    let dial = 50;
    const instructions = parseInput(input);

    for (const instruction of instructions) {
        if (instruction.dir === "R") {
            for (let i = 0; i < instruction.value; i++) {
                dial += 1;

                if (dial > 99) {
                    dial = 0;
                }

                if (dial === 0) {
                    count++;
                }
            }
        } else {
            for (let i = 0; i < instruction.value; i++) {
                dial -= 1;

                if (dial < 0) {
                    dial = 99;
                }

                if (dial === 0) {
                    count++;
                }
            }
        }
    }

    const end = performance.now();
    console.log(`Runtime Part 2: ${(end - start).toFixed(2)} ms`);

    return count;
}

function parseInput(input: string): { dir: string, value: number }[] {
    return input
        .trim()
        .split(/\s+/)
        .map(line => {
            const dir = line[0];
            const value = parseInt(line.slice(1), 10);
            return { dir, value };
        });
}

const input = readFileSync("input.txt", "utf-8");
console.log("Result Part 1: " + solvePart1(input));
console.log();
console.log("Result Part 2: " + solvePart2(input));
