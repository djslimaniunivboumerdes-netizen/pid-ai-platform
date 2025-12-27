
export function extractTags(text) {
  const regex = /(P|E|V|T|LT|PT|FT)-\d+[A-Z]?/g;
  return [...new Set(text.match(regex) || [])];
}
