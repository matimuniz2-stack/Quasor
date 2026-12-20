// Los rótulos de las figuras: «inmobiliaria · gerencia · datos de ejemplo» queda en
// «inmobiliaria · datos de ejemplo». Se guardan el primero (el rubro, o «mismo período»)
// y el último («datos de ejemplo»); la sección del medio ya la dice el titular, y con 3 o
// 4 figuras por página los rótulos largos se vuelven ruido.
export function captionCorta(caption?: string): string | undefined {
  if (!caption) return caption;
  const partes = caption.split(' · ').map((p) => p.trim()).filter(Boolean);
  return partes.length > 2 ? `${partes[0]} · ${partes[partes.length - 1]}` : partes.join(' · ');
}
