/**
 * Minimal, safe markdown-lite renderer for blog content.
 * Supports: ## / ### headings, - lists, **bold**, [text](url), paragraphs.
 * All raw HTML is escaped first, so article content can never inject markup.
 */
export function renderMarkdownLite(source: string): string {
  const escape = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const inline = (s: string) =>
    escape(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, (_m, text: string, url: string) =>
        url.startsWith('/')
          ? `<a href="${url}">${text}</a>`
          : `<a href="${url}" target="_blank" rel="noopener">${text}</a>`,
      );

  const blocks = source.trim().split(/\n{2,}/);
  return blocks
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (!lines.length) return '';
      if (lines.every((l) => l.startsWith('- '))) {
        return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
      }
      if (lines.length === 1 && lines[0].startsWith('### ')) return `<h3>${inline(lines[0].slice(4))}</h3>`;
      if (lines.length === 1 && lines[0].startsWith('## ')) return `<h2>${inline(lines[0].slice(3))}</h2>`;
      return `<p>${inline(lines.join(' '))}</p>`;
    })
    .join('\n');
}
