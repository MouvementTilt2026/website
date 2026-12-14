import { Marked, type Tokens } from 'marked';
import { resolveHref } from '../../domain/url/link-target';
import { isSafeHref } from '../../domain/url/safe-href';

const ALLOWED_TAG = /^<\/?(br|u)\s*\/?>$/i;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);

export const renderMarkdown = (markdown: string, base: string): string => {
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const content = this.parser.parseInline(tokens);
        return content.trim() ? `<h${depth}>${content}</h${depth}>` : '<p></p>';
      },
      html({ text }: Tokens.HTML | Tokens.Tag) {
        return ALLOWED_TAG.test(text.trim()) ? text : escapeHtml(text);
      },
      link({ href, tokens }: Tokens.Link) {
        const label = this.parser.parseInline(tokens);
        if (!isSafeHref(href)) return label;
        return `<a href="${escapeHtml(resolveHref(base, href))}">${label}</a>`;
      },
    },
  });
  return marked.parse(markdown, { async: false });
};
