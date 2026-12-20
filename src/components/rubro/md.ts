// Negrita mínima para los textos de las páginas de rubro: escapa el HTML y convierte
// **así** en <strong>. Nada más (sin links ni listas): el texto viene de src/content/.
const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

export function md(text: string): string {
  return text
    .replace(/[&<>"]/g, (c) => ESC[c])
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/** El mismo texto sin los asteriscos (para aria-label y similares). */
export function plain(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '$1');
}
