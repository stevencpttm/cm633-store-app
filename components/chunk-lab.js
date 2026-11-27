"use client";

import { useActionState } from "react";
import { buildIndexes, compareQuestion } from "../app/products/[id]/rag-actions";
import ProductAnswer from "./product-answer";

function ChunkList({ index }) {
  return (
    <details>
      <summary>{index.chunkSize} 字設定，共 {index.chunks.length} 段</summary>
      <ol className="chunk-list">
        {index.chunks.map(({ position, start, end, text }) => (
          <li key={position}>
            <strong>原文位置 {start}–{end}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </details>
  );
}

function QuestionComparison({ productId, short, long }) {
  const [state, action, pending] = useActionState(compareQuestion.bind(null, productId, short.id, long.id), {});

  return (
    <>
      <form action={action} className="ask-form">
        <label htmlFor="lab-question">用同一條問題比較兩組索引</label>
        <div className="form-row">
          <input id="lab-question" name="question" maxLength={500} required defaultValue={state.question} />
          <button disabled={pending}>{pending ? "正在比較兩組答案…" : "比較答案"}</button>
        </div>
      </form>
      {state.error && <p role="alert">{state.error}</p>}
      {state.short && (
        <div className="answer-comparison">
          <article className="panel">
            <h3>{short.chunkSize} 字段落</h3>
            <ProductAnswer result={state.short} inspect />
          </article>
          <article className="panel">
            <h3>{long.chunkSize} 字段落</h3>
            <ProductAnswer result={state.long} inspect />
          </article>
        </div>
      )}
    </>
  );
}

export default function ChunkLab({ productId }) {
  const [state, action, pending] = useActionState(buildIndexes.bind(null, productId), {
    shortSize: 160, longSize: 380, overlap: 20,
  });

  return (
    <>
      <form action={action} className="panel">
        <h2>建立兩組索引</h2>
        <div className="chunk-settings">
          <div className="field">
            <label htmlFor="short-size">短段字數</label>
            <input id="short-size" name="shortSize" type="number" min="80" max="799" defaultValue={state.shortSize} required />
          </div>
          <div className="field">
            <label htmlFor="long-size">長段字數</label>
            <input id="long-size" name="longSize" type="number" min="81" max="800" defaultValue={state.longSize} required />
          </div>
          <div className="field">
            <label htmlFor="overlap">重疊字數</label>
            <input id="overlap" name="overlap" type="number" min="0" max="100" defaultValue={state.overlap} required />
          </div>
        </div>
        <button disabled={pending}>{pending ? "正在切分及向量化…" : "建立索引"}</button>
        {state.error && <p role="alert">{state.error}</p>}
      </form>
      {state.short && (
        <>
          <div className="panel">
            <h2>檢查切分結果</h2>
            <ChunkList index={state.short} />
            <ChunkList index={state.long} />
          </div>
          <QuestionComparison key={`${state.short.id}:${state.long.id}`} productId={productId} short={state.short} long={state.long} />
        </>
      )}
    </>
  );
}
