import { randomUUID } from "node:crypto";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductChat from "../../../components/product-chat";
import ReviewSummary from "../../../components/review-summary";
import CheckoutForm from "../../../components/checkout-form";
import { graphql } from "../../../lib/graphql";
import { money } from "../../../lib/money";

export const dynamic = "force-dynamic";

const detailQuery = /* GraphQL */ `
  query ProductDetails($id: ID!) {
    product(id: $id) {
      id title description priceCents
      category { id name }
      images { path altText }
      comments(limit: 30) { id name rating body }
      documents { id title body }
    }
  }
`;

export default async function ProductPage({ params }) {
  const { id } = await params;
  const { product } = await graphql(detailQuery, { id });
  if (!product) notFound();

  return (
    <>
      <nav className="breadcrumbs" aria-label="頁面路徑">
        <Link href="/">商品目錄</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/?category=${product.category.id}`}>{product.category.name}</Link>
      </nav>
      <section className="product-detail">
        <div className="product-gallery">
          {product.images.map(image => <img key={image.path} src={image.path} alt={image.altText} width="650" height="650" />)}
        </div>
        <div>
          <h1>{product.title}</h1>
          <p className="price">{money(product.priceCents)}</p>
          <p>{product.description}</p>
          <CheckoutForm productId={id} requestId={randomUUID()} />
        </div>
      </section>
      <section className="panel" aria-labelledby="question-heading">
        <h2 id="question-heading">商品快問</h2>
        <ProductChat productId={id} />
        <div className="guide-links">
          {product.documents.map(guide => (
            <details key={guide.id}>
              <summary>閱讀商品指南</summary>
              <p className="guide-text">{guide.body}</p>
            </details>
          ))}
          <Link href={`/products/${id}/lab`}>段落切分實驗</Link>
        </div>
      </section>
      <section className="panel" aria-labelledby="review-heading">
        <h2 id="review-heading">顧客評論</h2>
        <ReviewSummary productId={id} comments={product.comments} />
        {product.comments.length ? (
          <ul className="reviews">
            {product.comments.map(comment => (
              <li key={comment.id} id={comment.id}>
                <strong>{comment.name}</strong>
                <span className="rating">{comment.rating} / 5</span>
                <p>{comment.body}</p>
              </li>
            ))}
          </ul>
        ) : <p>暫無評論。</p>}
      </section>
    </>
  );
}
