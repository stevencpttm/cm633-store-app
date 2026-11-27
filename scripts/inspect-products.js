import { graphql } from "../lib/graphql.js";

const data = await graphql(`
  query {
    products {
      id
      title
      description
      category {
        name
      }
    }
  }
`);

console.log(data);
