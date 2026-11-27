"use client";

import { useActionState } from "react";
import { summarize } from "../app/products/[id]/reviews";

export default function ReviewSummary({ comments, productId }) {
  const [state, requestSummary, pending] = useActionState(() => summarize(productId), {});
  if (!comments.length) return null;

  function renderThemes(title, themes) {
    return (
      <div>
        <h3>{title}</h3>
        {themes.length === 0 ? <p>評論未提及。</p> : (
          <ul>
            {themes.map(({ text, commentIds }, index) => (
              <li key={index}>
                {text}
                <ul className="citation-list">
                  {commentIds.map(id => (
                    <li key={id}><a href={`#${id}`}>{comments.find(comment => comment.id === id)?.name ?? id}的評論</a></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return (
    <div className="review-summary">
      <form action={requestSummary}>
        <button disabled={pending}>{pending ? "正在整理評論…" : "摘要顧客評論"}</button>
      </form>
      {state.error && <p role="alert">{state.error}</p>}
      {state.summary && (
        <div aria-live="polite">
          <p>已讀取 {state.summary.count} 則評論</p>
          {renderThemes("常見優點", state.summary.pros)}
          {renderThemes("常見問題", state.summary.concerns)}
        </div>
      )}
    </div>
  );
}
