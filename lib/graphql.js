export const graphqlUrl = process.env.GRAPHQL_URL || `http://127.0.0.1:${process.env.GRAPHQL_PORT || 4400}/graphql`;

export async function graphql(query, variables = {}) {
  const response = await fetch(graphqlUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
    signal: AbortSignal.timeout(180_000),
  });
  const result = await response.json();
  if (!response.ok || result.errors?.length) {
    throw new Error(result.errors?.[0]?.message || "無法讀取商店資料。");
  }

  return result.data;
}
