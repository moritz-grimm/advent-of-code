import { readInput, timed } from "../../utils";

function solvePart1(input: string): number {
    const numbers = parseInput(input);
    const amountPerNumber = new Map<number, number>();

    numbers.forEach(num => {
        amountPerNumber.set(num, (amountPerNumber.get(num) ?? 0) + 1);
    });

    const res = Array.from(amountPerNumber)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .reduce((acc, curr) => acc * curr[0], 1);

    return res;
}

function solvePart2(input: string): number {
    const numbers = parseInput(input);
    const amountPerNumber = new Map<number, number>();

    numbers.forEach(num => {
        amountPerNumber.set(num, (amountPerNumber.get(num) ?? 0) + 1);
    });

    const res = Array.from(amountPerNumber)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3)
        .reduce((acc, curr) => acc * curr[0], 1);

    return res;
}

function parseInput(input: string): number[] {
    return input.trim().split(/\n+/).map(Number);
}

const input = await readInput(2026, 1);
console.log(`Result Part 1: ${timed("Part 1", () => solvePart1(input))}`);
console.log(`Result Part 2: ${timed("Part 2", () => solvePart2(input))}`);
