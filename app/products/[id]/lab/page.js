import Link from "next/link";
import { notFound } from "next/navigation";
import ChunkLab from "../../../../components/chunk-lab";
import { graphql } from "../../../../lib/graphql";

export const dynamic = "force-dynamic";
export const metadata = { title: "段落切分實驗｜小日子商店" };

const labGuide = /* GraphQL */ `
  query LabGuide($id: ID!) {
    product(id: $id) { id title documents { id title body } }
  }
`;

export default async function LabPage({ params }) {
  const { id } = await params;
  const { product } = await graphql(labGuide, { id });
  const guide = product?.documents[0];
  if (!guide) notFound();

  return (
    <>
      <nav className="breadcrumbs" aria-label="頁面路徑">
        <Link href="/">商品目錄</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/products/${product.id}`}>{product.title}</Link>
      </nav>
      <h1>段落切分實驗</h1>
      <p>兩組設定各取最相近的兩個段落。比較證據、答案和模型讀取的 token 數。</p>
      <details className="panel">
        <summary>閱讀原文 · {guide.title}</summary>
        <p className="guide-text">{guide.body}</p>
      </details>
      <ChunkLab productId={product.id} />
    </>
  );
}
