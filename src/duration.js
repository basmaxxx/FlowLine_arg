// Lee una duración de CSS en milisegundos. Al compilar, "300ms" puede quedar como ".3s"
export default function duration(el, name) {
  const value = getComputedStyle(el).getPropertyValue(name).trim()
  return parseFloat(value) * (value.endsWith('ms') ? 1 : 1000) || 0
}
