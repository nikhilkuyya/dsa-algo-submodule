import { readFileSync } from "node:fs";
import { join } from 'node:path'

export async function getInput(
  filename: string,
): Promise<[number, number, number, [number, number][]]> {
  const filePath = join(__dirname, `./${filename}.txt`);
  const content = await readFileSync(filePath, "utf-8");
  const nestedArray = content
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "")
    .map((line) => line.trim().split(/\s+/));
  const [firstrow, ...rest] = nestedArray;
  return [firstrow[0] as any, firstrow[1] as any, firstrow[2] as any, rest as any];
}
