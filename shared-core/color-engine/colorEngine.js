
export function colorByDiameter(d) {
  if (d < 4) return "orange";
  if (d === 8) return "red";
  if (d === 20) return "blue";
  if (d > 24) return "green";
  return "gray";
}
