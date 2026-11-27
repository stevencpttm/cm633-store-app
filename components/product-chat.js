"use client";

import { useActionState } from "react";
import { askProduct } from "../app/products/[id]/rag-actions";
import ProductAnswer from "./product-answer";

export default function ProductChat({ productId }) {
  const [state, action, pending] = useActionState(askProduct.bind(null, productId), {});

  return (
    <div>
      <form action={action} className="ask-form">
        <label htmlFor="product-question">你想了解甚麼？</label>
        <div className="form-row">
          <input id="product-question" name="question" type="text" maxLength={500} required defaultValue={state.question} />
          <button disabled={pending}>{pending ? "正在查找指南…" : "詢問"}</button>
        </div>
      </form>
      {state.error && <p role="alert">{state.error}</p>}
      {state.result && <ProductAnswer result={state.result} />}
    </div>
  );
}
