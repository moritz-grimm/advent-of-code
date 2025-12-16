import { readFileSync } from "node:fs";

function solvePart1(input: string): number {
    const start = performance.now();
    const parsedInput = parseInput(input);
    let grandTotal = 0;
    const inputLenght = parsedInput.length - 1;

    for (let row = 0; row < parsedInput[0].length; row++) {
        const operator = parsedInput[inputLenght][row];
        const nums = [];

        for (let column = 0; column < parsedInput.length - 1; column++) {
            nums.push(Number(parsedInput[column][row]));
        }

        if (operator === "+") {
            grandTotal += nums.reduce((sum, value) => sum + value, 0);
        } else {
            grandTotal += nums.reduce((product, value) => product * value, 1);
        }

    }

    const end = performance.now();
    console.log(`Runtime Part 1: ${end - start} ms`);

    return grandTotal;
}

function parseInput(input: string): string[][] {
    return input
        .trim()
        .split(/\r?\n/)
        .map(line => {
            return line.replaceAll(/\s+/g, " ").trim().split(/\s/);
        });
}

const input = readFileSync("./input.txt", "utf-8");
console.log("Result Part 1: " + solvePart1(input));
