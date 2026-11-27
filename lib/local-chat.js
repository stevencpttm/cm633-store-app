const url =
  process.env.OLLAMA_URL ||
  `http://127.0.0.1:${process.env.OLLAMA_PORT || 11434}`;
const model = "qwen3:4b-instruct-2507-q4_K_M";

export async function generateJson(messages, schema, maxTokens) {
  let response;
  try {
    response = await fetch(new URL("/api/chat", url), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages,
        stream: false,
        format: schema,
        options: {
          temperature: 0,
          num_ctx: 4096,
          num_thread: 4,
          num_predict: maxTokens,
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(120_000),
    });
  } catch {
    throw new Error("無法連接本機文字模型，請確認 Ollama 服務已啟動。");
  }

  if (!response.ok) {
    console.error(
      "Local chat HTTP status:",
      response.status,
      await response.text(),
    );
    throw new Error("本機文字模型暫時無法使用。");
  }

  const result = await response.json();
  try {
    return {
      data: JSON.parse(result.message.content),
      inputTokens: result.prompt_eval_count ?? null,
      outputTokens: result.eval_count ?? null,
    };
  } catch {
    throw new Error("本機模型回應不完整，請再試一次。");
  }
}
