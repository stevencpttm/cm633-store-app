export function splitGuide(
  text,
  chunkSize = 180,
  overlap = 30,
  method = "fixed",
) {
  if (method !== "fixed" && method !== "sentences") {
    throw new RangeError("切分方式應為 fixed 或 sentences。");
  }
  if (
    !Number.isInteger(chunkSize) ||
    !Number.isInteger(overlap) ||
    overlap < 0 ||
    overlap >= chunkSize
  ) {
    throw new RangeError("重疊字數必須少於段落長度。");
  }
  const characters = Array.from(text);
  const chunks = [];

  for (let start = 0; start < characters.length; ) {
    const maxEnd = Math.min(start + chunkSize, characters.length);
    let end = maxEnd;
    if (method === "sentences" && maxEnd < characters.length) {
      const minimumEnd = Math.max(
        start + overlap + 1,
        maxEnd - Math.floor(chunkSize / 4),
      );
      for (const separator of [/\n/u, /[。！？；]/u]) {
        let candidate = maxEnd;
        while (
          candidate >= minimumEnd &&
          !separator.test(characters[candidate - 1])
        ) {
          candidate--;
        }
        if (candidate >= minimumEnd) {
          end = candidate;
          break;
        }
      }
    }
    chunks.push({ start, end, text: characters.slice(start, end).join("") });
    if (end === characters.length) break;
    start = end - overlap;
  }
  return chunks;
}
