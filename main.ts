// Boost-X daily entry 2026-12-18 (play code makefun-yodel-wind-chain):
// copy POSTS.json to the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const posts = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
if (!Array.isArray(posts.posts) || posts.posts.length === 0 || posts.posts.length > 4) {
  throw new Error("POSTS.json must list 1-4 post URLs");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
console.log(`boost-x: ${posts.posts.length} posts handed in`);
