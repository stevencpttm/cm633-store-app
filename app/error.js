"use client";

export default function StoreError({ reset }) {
  return (
    <>
      <h1>暫時無法載入</h1>
      <p>請確認課堂商店服務已啟動，再試一次。</p>
      <button type="button" onClick={reset}>重試</button>
    </>
  );
}
