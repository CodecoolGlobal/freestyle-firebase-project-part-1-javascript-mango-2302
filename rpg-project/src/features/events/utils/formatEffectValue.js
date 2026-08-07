export function formatEffectValue(value) {
  if (value > 0) {
    return `+${value}`;
  }
  return String(value);
}
