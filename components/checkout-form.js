"use client";

import { useActionState } from "react";
import { placeOrder } from "../app/products/[id]/checkout";
import { money } from "../lib/money";

export default function CheckoutForm({ productId, requestId }) {
  const [state, action, pending] = useActionState(placeOrder, {});

  if (state.order) {
    return (
      <div className="checkout" role="status">
        <h2>已建立示範訂單</h2>
        <p>{state.order.product.title} · {money(state.order.priceCents)}</p>
        <p>訂單編號 <code>{state.order.reference}</code></p>
      </div>
    );
  }

  return (
    <form className="checkout" action={action}>
      <h2>訪客結帳</h2>
      <p>每張示範訂單購買一件商品。請使用練習用姓名及電郵。</p>
      <input name="productId" type="hidden" value={productId} />
      <input name="requestId" type="hidden" value={requestId} />
      <div className="field">
        <label htmlFor="guest-name">姓名</label>
        <input id="guest-name" name="guestName" required maxLength={60} defaultValue={state.values?.guestName} />
      </div>
      <div className="field">
        <label htmlFor="guest-email">電郵</label>
        <input id="guest-email" name="guestEmail" type="email" required maxLength={254} defaultValue={state.values?.guestEmail} />
      </div>
      <button disabled={pending}>{pending ? "正在建立訂單…" : "建立訂單"}</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
