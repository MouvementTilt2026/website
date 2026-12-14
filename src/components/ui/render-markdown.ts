import { Marked, type Tokens } from 'marked';
import { resolveHref } from '../../domain/url/link-target';
import { isSafeHref } from '../../domain/url/safe-href';

const ALLOWED_TAG = /^<\/?(br|u)\s*\/?>$/i;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);

// Announces levels without gaps to screen readers while keeping the look of the written level.
const levelShift = (marked: Marked, markdown: string, topLevel: number) => {
  const depths = marked
    .lexer(markdown)
    .flatMap((token) => (token.type === 'heading' ? [token.depth] : []));
  return depths.length ? Math.max(0, Math.min(...depths) - topLevel) : 0;
};

export const renderMarkdown = (markdown: string, base: string, topLevel?: number): string => {
  let shift = 0;
  const marked = new Marked({
    // A line starting with a tab is an indented list typed by an editor, not a code sample.
    tokenizer: { code: () => undefined },
    renderer: {
      heading({ tokens, depth: written }: Tokens.Heading) {
        // The page title is the only level 1.
        const depth = Math.max(written, 2);
        const content = this.parser.parseInline(tokens);
        const level = shift ? ` aria-level="${depth - shift}"` : '';
        return content.trim() ? `<h${depth}${level}>${content}</h${depth}>` : '<p></p>';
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
  if (topLevel) shift = levelShift(marked, markdown, topLevel);
  return marked.parse(markdown, { async: false });
};
