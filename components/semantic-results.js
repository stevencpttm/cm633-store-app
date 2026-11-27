import ProductCard from "./product-card";
import { rankProducts } from "../lib/semantic-search";

export default async function SemanticResults({ keyword, categoryId }) {
  let hits;

  try {
    hits = await rankProducts(keyword, categoryId);
  } catch (error) {
    return <p role="alert">{error.message}</p>;
  }
  if (!hits.length) return <p>沒有可比較的商品。</p>;

  return (
    <div className="grid">
      {hits.map(({ product, distance }) => (
        <div key={product.id} className="ranked-product">
          <ProductCard product={product} />
          <p>餘弦距離 {distance.toFixed(3)}</p>
        </div>
      ))}
    </div>
  );
}
