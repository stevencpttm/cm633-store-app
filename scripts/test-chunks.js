import { graphql } from "../lib/graphql.js";
import { splitGuide } from "../lib/chunks.js";

const { product } = await graphql(`
  {
    product(id: "backpack") {
      description
      documents {
        id
        body
      }
    }
  }
`);

const chunks = splitGuide(
  product.documents.find((doc) => doc.id === "backpack-guide").body,
);

console.log("總段數", chunks.length);
console.log("第一段", chunks[0]);
