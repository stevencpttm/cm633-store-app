"use server";

import { graphql } from "../../../lib/graphql";

const checkoutMutation = /* GraphQL */ `
  mutation Checkout($input: CreateOrderInput!) {
    createOrder(input: $input) {
      reference priceCents
      product { title category { name } }
    }
  }
`;

export async function placeOrder(_state, formData) {
  const input = Object.fromEntries(["productId", "requestId", "guestName", "guestEmail"]
    .map(field => [field, String(formData.get(field) ?? "")]));
  try {
    const { createOrder } = await graphql(checkoutMutation, { input });
    return { order: createOrder };
  } catch (error) {
    return { error: error.message, values: { guestName: input.guestName, guestEmail: input.guestEmail } };
  }
}
