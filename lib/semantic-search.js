import { graphql } from "./graphql.js";

const embed = /* GraphQL */ `
  query EmbedSearch($text: String!) {
    embedQuery(text: $text, target: PRODUCT)
  }
`;

const search = /* GraphQL */ `
  query RankedProducts($embedding: [Float!]!, $categoryId: ID) {
    productsNear(embedding: $embedding, categoryId: $categoryId, limit: 5) {
      distance
      product {
        id
        title
        priceCents
        category {
          name
        }
        images {
          path
          altText
        }
      }
    }
  }
`;

export async function rankProducts(keyword, categoryId) {
  const embeddingData = await graphql(`query {
    embedQuery(text: "${keyword}")
  }`);

  const result = await graphql(`
    query {
      productsNear(embedding: ${JSON.stringify(embeddingData.embedQuery)}) {
        distance
        product {
          id
          title
          priceCents
          category {
            name
          }
          images {
            path
            altText
          }
        }
      }
    }
  `);

  console.log(result);

  return result.productsNear ?? [];
}
