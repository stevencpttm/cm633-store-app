import { graphql } from "./graphql.js";
import { generateJson } from "./local-chat.js";

const readComments = /* GraphQL */ `
  query ReviewInput($id: ID!) {
    product(id: $id) {
      title
      comments(limit: 30) {
        id
        rating
        body
      }
    }
  }
`;

const themeSchema = {
  type: "object",
  additionalProperties: false,
  required: ["text", "commentIds"],
  properties: {
    text: { type: "string" },
    commentIds: {
      type: "array",
      items: { type: "string" },
      minItems: 1,
      maxItems: 2,
    },
  },
};
const themes = { type: "array", items: themeSchema, maxItems: 2 };
const summarySchema = {
  type: "object",
  additionalProperties: false,
  required: ["pros", "concerns"],
  properties: { pros: themes, concerns: themes },
};

export async function summarizeReviews(productId) {
  const data = await graphql(readComments, {
    id: productId,
  });

  console.log(JSON.stringify(data, null, 2));

  // Make LLM call
  const response = await generateJson([
    {
      role: "user",
      content: `You are writing a summary for a product of a e-commerce website, here are the information:
- Product name: ${data.product.title}
- Comments: ${JSON.stringify(data.product.comments)}

Please analyze the comments and put them into two pools: pros and concerns, and response in JSON format as below:

{
  pros: [
    { text: '[the summary]', commentIds: ['[comment-id-1]', '[comment-id-2]', ...] }
  ],
  concerns: [
    { text: '[the summary]', commentIds: ['[comment-id-1]', '[comment-id-2]', ...] }
  ],
}
`,
    },
  ]);

  return {
    count: 5,
    ...response.data,
  };
}
