import { graphql } from "../lib/graphql.js";
import {
  embedCatalogTexts,
  verifyEmbeddingModel,
} from "../lib/catalog-embeddings.js";
import fs from "node:fs/promises";

// Check if the embedding model is online
await verifyEmbeddingModel();

const catalog = /* GraphQL */ `
  query CatalogForEmbeddings {
    products(limit: 30) {
      id
      title
      description
      category {
        name
      }
    }
  }
`;

const { products } = await graphql(catalog);
// console.log(`已讀取 ${products.length} 件商品。`);

for (const product of products) {
  const singleSentence = [
    product.title,
    product.category.name,
    product.description,
    "!!!",
  ].join(", ");

  const embeddedResult = await embedCatalogTexts([singleSentence]);

  const result = await graphql(`mutation {
    setProductEmbedding(
      embedding: ${JSON.stringify(embeddedResult[0])},
      model: "qwen3-embedding:0.6b@ac6da0dfba84",
      productId: "${product.id}"
    ) {
      productId
    }
  }`);

  console.log(`Product ${product.id} has been updated.`);
}

// await fs.writeFile(
//   "./data/" + first.id + ".json",
//   JSON.stringify({
//     ...first,
//     embeddding: embeddedResult[0],
//   }),
// );
