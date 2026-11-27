const response = await fetch(process.env.OLLAMA_URL + "/api/embed", {
  method: "POST",
  header: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "qwen3-embedding:0.6b",
    input: ["macbook"],
    truncate: false,
  }),
});

const result = await response.json();

console.log(JSON.stringify(result));
