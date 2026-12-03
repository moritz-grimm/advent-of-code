import { readInput, timed } from "../../utils";

function solvePart1(input: string): number {
    const grid = parseInput(input);
    let paperRolesSum = 0;

    for (let row = 0; row < grid.length; row++) {
        for (let column = 0; column < grid[row].length; column++) {
            if (grid[row][column] === "@" && isAccessible(grid, row, column)) {
                paperRolesSum++;
            }
        }
    }

    return paperRolesSum;
}

function solvePart2(input: string): number {
    const grid = parseInput(input);
    let paperRolesSum = 0;
    let changed = true;

    while (changed) {
        changed = false;
        for (let row = 0; row < grid.length; row++) {
            for (let column = 0; column < grid[row].length; column++) {
                if (grid[row][column] === "@" && isAccessible(grid, row, column)) {
                    grid[row][column] = "X";
                    changed = true;
                    paperRolesSum++;
                }
            }
        }
    }

    return paperRolesSum;
}

function parseInput(input: string): string[][] {
    return input
        .trim()
        .split("\n")
        .map(line => line.split(""));
}

function isAccessible(grid: string[][], row: number, col: number): boolean {
    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1], [0, 1],
        [1, -1], [1, 0], [1, 1],
    ];
    let adjacentPaperCount = 0;

    for (const [dRow, dCol] of directions) {
        const newRow = row + dRow;
        const newCol = col + dCol;

        if (newRow >= 0 && newRow < grid.length && newCol >= 0 && newCol < grid[newRow].length) {
            if (grid[newRow][newCol] === "@") {
                adjacentPaperCount++;
            }
        }
    }

    return adjacentPaperCount < 4;
}

const input = await readInput(2025, 4);
console.log(`Result Part 1: ${timed("Part 1", () => solvePart1(input))}`);
console.log();
console.log(`Result Part 2: ${timed("Part 2", () => solvePart2(input))}`);
