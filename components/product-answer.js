export default function ProductAnswer({ result, inspect = false }) {
  const shown = inspect
    ? result.retrieved
    : result.retrieved.filter(({ chunk }) => result.citations.includes(chunk.id));

  return (
    <div className="product-answer" aria-live="polite">
      <p>{result.answer}</p>
      {inspect && <p>輸入 token 數 <strong>{result.inputTokens ?? "未提供"}</strong></p>}
      {shown.length > 0 && (
        <div className="passages">
          <h4>{inspect ? "檢索到的段落" : "答案來源"}</h4>
          {shown.map(({ chunk, distance }) => (
            <details key={chunk.id} open={inspect || undefined}>
              <summary>
                {chunk.document.title} · 第 {chunk.position} 段
                {inspect && ` · 距離 ${distance.toFixed(3)}`}
                {inspect && result.citations.includes(chunk.id) && " · 已引用"}
              </summary>
              <p>{chunk.text}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
