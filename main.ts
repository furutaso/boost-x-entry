// Boost X entry: lists the entrant's X post addresses from POSTS.json.
// Node 22, standard library only, no network.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts: string[] = Array.isArray(data) ? data : data.posts;

if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 post addresses");
}
for (const url of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`Not an X post address: ${url}`);
  }
}
console.log(JSON.stringify({ posts }, null, 2));
