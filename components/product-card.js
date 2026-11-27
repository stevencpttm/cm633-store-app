import Link from "next/link";
import { money } from "../lib/money";

export default function ProductCard({ product }) {
  const image = product.images[0];

  return (
    <article className="product-card">
      <Link href={`/products/${product.id}`}>
        {image && <img src={image.path} alt={image.altText} width="650" height="650" loading="lazy" />}
        <div className="card-copy">
          <p className="eyebrow">{product.category.name}</p>
          <h2>{product.title}</h2>
          <strong>{money(product.priceCents)}</strong>
        </div>
      </Link>
    </article>
  );
}
