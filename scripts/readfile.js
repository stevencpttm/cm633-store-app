import fs from "node:fs/promises";

const backpack = await fs.readFile("./data/backpack.json", "utf-8");
const data = JSON.parse(backpack);

console.log(data);
