# 小日子商店 · Next.js 課堂專案

用 Docker 課堂套件啟動 GraphQL 與 Ollama。回到這個可編輯的 Next.js 專案執行以下指令。

```sh
cp .env.example .env.local
npm ci
npm run dev
```

開啟 `http://localhost:3000`。如有變更 Docker 主機端口，更新 `.env.local` 並重啟 Next.js。

起始版可瀏覽商品、用關鍵字搜尋及訪客結帳。依學生講義完成語意搜尋、評論摘要、段落索引及商品問答。練習生成的商品向量輸出到 `runtime/product-vectors.json`。
