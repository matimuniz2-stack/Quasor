// Texto con negritas mínimas: «**Sincronizar con Tokko**» → <strong>. Escapa todo lo
// demás, así que se puede pasar a set:html sin riesgo (los textos son nuestros igual).
const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

export function rico(s: string): string {
  return s.replace(/[&<>"]/g, (c) => ESC[c]).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/** El mismo texto sin las marcas (para JSON-LD o aria-label). */
export const plano = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1');
