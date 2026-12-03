import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [year, day] = process.argv.slice(2);
const dir = resolve(`${year}/day-${day.padStart(2, "0")}`);

await import(pathToFileURL(resolve(dir, "solution.ts")).href);
