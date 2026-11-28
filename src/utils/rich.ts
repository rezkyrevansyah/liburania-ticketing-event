const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Teks data dengan `_istilah_` menjadi HTML aman: istilah asing dicetak miring sesuai PUEBI. */
export const rich = (text: string) => escapeHtml(text).replace(/_([^_]+)_/g, '<i>$1</i>');

/** Versi teks polos (untuk atribut seperti alt dan aria-label). */
export const plain = (text: string) => text.replace(/_([^_]+)_/g, '$1');
