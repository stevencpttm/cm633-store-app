import { buildGuideIndex } from "../lib/rag-flow.js";

const [productId = "backpack", size = "80", overlap = "20", method = "fixed"] =
  process.argv.slice(2);
if (!["fixed", "sentences"].includes(method))
  throw new Error("請使用 fixed 或 sentences。");

const index = await buildGuideIndex(
  productId,
  Number(size),
  Number(overlap),
  method,
);
console.log(`索引 ID ${index.id}，共 ${index.chunks.length} 段。`);
console.table(
  index.chunks.map(({ position, start, end }) => ({ position, start, end })),
);
