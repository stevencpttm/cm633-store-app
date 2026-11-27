const url = process.env.OLLAMA_URL || "http://127.0.0.1:11434";
const model = "qwen3-embedding:0.6b";
const digest = "ac6da0dfba84";
export const embeddingProfile = `${model}@${digest}`;

export async function verifyEmbeddingModel() {
  const response = await fetch(new URL("/api/tags", url), {
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok)
    throw new Error(`無法讀取 Ollama 模型清單（HTTP ${response.status}）。`);
  const { models } = await response.json();
  const local = models.find((item) => item.name === model);
  if (!local?.digest?.split(":").at(-1).startsWith(digest)) {
    throw new Error(
      `請啟動課堂版本的 Ollama，並確認模型 ${embeddingProfile} 已安裝。`,
    );
  }
}

function validVector(vector) {
  return (
    Array.isArray(vector) &&
    vector.length === 1024 &&
    vector.every(
      (value) => Number.isFinite(value) && Math.abs(value) <= 1.01,
    ) &&
    vector.some((value) => value !== 0)
  );
}

export async function embedCatalogTexts(texts) {
  const response = await fetch(new URL("/api/embed", url), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, input: texts, truncate: false }),
    signal: AbortSignal.timeout(120_000),
  });
  if (!response.ok)
    throw new Error(`Ollama embedding 失敗（HTTP ${response.status}）。`);
  const { embeddings } = await response.json();
  if (embeddings?.length !== texts.length || !embeddings.every(validVector)) {
    throw new Error("Ollama 未傳回與商品數量相符的 1024 維向量。");
  }
  return embeddings;
}
