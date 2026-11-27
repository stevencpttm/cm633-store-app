"use server";

import { summarizeReviews } from "../../../lib/reviews";

export async function summarize(productId) {
  try {
    return { summary: await summarizeReviews(productId) };
  } catch (error) {
    return { error: error.message };
  }
}
