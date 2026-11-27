import { graphql } from "./graphql.js";
import { generateJson } from "./local-chat.js";
import { splitGuide } from "./chunks.js";

export const baselineIndexId = "baseline";
export const passagesPerQuestion = 2;

const getGuide = /* GraphQL */ `
  query ReadGuide($id: ID!) {
    product(id: $id) { documents { id title body } }
  }
`;

const createIndex = /* GraphQL */ `
  mutation CreateIndex($input: CreateRagIndexInput!) {
    createRagIndex(input: $input) { id chunkSize overlap }
  }
`;

const saveChunks = /* GraphQL */ `
  mutation StoreChunks($indexId: ID!, $documentId: ID!, $chunks: [ProductChunkInput!]!) {
    indexProductDocument(indexId: $indexId, documentId: $documentId, chunks: $chunks) {
      chunks { position start end text }
    }
  }
`;

const embedQuestion = /* GraphQL */ `
  query EmbedQuestion($text: String!) { embedQuery(text: $text, target: PASSAGE) }
`;

const findChunks = /* GraphQL */ `
  query FindEvidence($productId: ID!, $indexId: ID!, $embedding: [Float!]!, $limit: Int!) {
    findProductChunks(productId: $productId, indexId: $indexId, embedding: $embedding, limit: $limit) {
      distance
      chunk {
        id position text
        document { id title }
      }
    }
  }
`;

const insufficient = "現有商品指南的資料不足以回答這個問題。";

export async function buildGuideIndex() {
  throw new Error("請先完成段落索引的程式。");
}

export async function runProductQuestion() {
  throw new Error("請先完成商品問答的程式。");
}
