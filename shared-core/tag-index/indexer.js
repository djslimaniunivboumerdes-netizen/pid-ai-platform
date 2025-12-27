
export function buildIndex(tags) {
  const index = {};
  tags.forEach(t => {
    const key = t[0];
    index[key] = index[key] || [];
    index[key].push(t);
  });
  return index;
}
