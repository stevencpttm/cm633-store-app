"use server";

import { baselineIndexId, buildGuideIndex, runProductQuestion } from "../../../lib/rag-flow";

function readQuestion(formData) {
  const question = String(formData.get("question") ?? "").trim();
  if (!question || question.length > 500) throw new Error("請輸入 1 至 500 個字。");
  return question;
}

export async function askProduct(productId, _state, formData) {
  try {
    const question = readQuestion(formData);
    const [result] = await runProductQuestion(productId, question, [baselineIndexId]);
    return { question, result };
  } catch (error) {
    return { error: error.message };
  }
}

export async function buildIndexes(productId, _state, formData) {
  const shortSize = Number(formData.get("shortSize"));
  const longSize = Number(formData.get("longSize"));
  const overlap = Number(formData.get("overlap"));
  if (!Number.isInteger(shortSize) || !Number.isInteger(longSize) || !Number.isInteger(overlap) ||
      shortSize < 80 || longSize > 800 || shortSize >= longSize || overlap < 0 || overlap > 100 || overlap >= shortSize) {
    return { shortSize, longSize, overlap, error: "請輸入兩個不同的段落長度，短段須為 80 至 799 字，長段最多 800 字。重疊最多 100 字且短於短段。" };
  }

  try {
    const short = await buildGuideIndex(productId, shortSize, overlap);
    const long = await buildGuideIndex(productId, longSize, overlap);
    return { short, long, shortSize, longSize, overlap };
  } catch (error) {
    return { shortSize, longSize, overlap, error: error.message };
  }
}

export async function compareQuestion(productId, shortId, longId, _state, formData) {
  try {
    const question = readQuestion(formData);
    const [short, long] = await runProductQuestion(productId, question, [shortId, longId]);
    return { question, short, long };
  } catch (error) {
    return { error: error.message };
  }
}
