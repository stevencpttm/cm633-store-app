import { Suspense } from "react";
import Link from "next/link";
import ProductCard from "../components/product-card";
import SemanticResults from "../components/semantic-results";
import { graphql } from "../lib/graphql";

export const dynamic = "force-dynamic";

const catalogQuery = /* GraphQL */ `
  query Catalog($keyword: String, $categoryId: ID) {
    categories { id name }
    products(keyword: $keyword, categoryId: $categoryId) {
      id title priceCents
      category { name }
      images { path altText }
    }
  }
`;

export default async function Home({ searchParams }) {
  const { q, category, mode } = await searchParams;
  const keyword = typeof q === "string" ? q.slice(0, 120).trim() : "";
  const categoryId = typeof category === "string" ? category : null;
  const compare = mode === "compare" && Boolean(keyword);
  const { categories, products } = await graphql(catalogQuery, { keyword, categoryId });

  return (
    <>
      <h1>商品目錄</h1>
      <form className="search-form" action="/">
        <label htmlFor="catalog-query">搜尋商品</label>
        <div className="form-row">
          <input id="catalog-query" name="q" type="search" defaultValue={keyword} maxLength={120} placeholder="例如：背包" />
          {categoryId && <input type="hidden" name="category" value={categoryId} />}
          <button name="mode" value="keyword">關鍵字搜尋</button>
          <button name="mode" value="compare">比較語意搜尋</button>
        </div>
      </form>
      <nav className="filters" aria-label="商品分類">
        {[{ id: null, name: "全部商品" }, ...categories].map(({ id, name }) => {
          const query = new URLSearchParams(keyword ? { q: keyword } : {});
          if (id) query.set("category", id);
          if (compare) query.set("mode", "compare");
          return <Link key={id ?? "all"} href={`/?${query}`} aria-current={categoryId === id ? "page" : undefined}>{name}</Link>;
        })}
      </nav>
      <div className={compare ? "search-comparison" : undefined}>
        <section aria-label="關鍵字搜尋結果">
          {compare && <h2>關鍵字搜尋</h2>}
          <p className="result-count">共 {products.length} 件商品</p>
          <div className="grid">
            {products.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
          {products.length === 0 && <p>沒有符合條件的商品。</p>}
        </section>
        {compare && (
          <section aria-label="語意搜尋結果">
            <h2>語意搜尋</h2>
            <p className="result-count">最多顯示 5 件商品，距離越小越接近。</p>
            <Suspense key={`${keyword}:${categoryId}`} fallback={<p role="status">本機模型正在搜尋…</p>}>
              <SemanticResults keyword={keyword} categoryId={categoryId} />
            </Suspense>
          </section>
        )}
      </div>
    </>
  );
}
