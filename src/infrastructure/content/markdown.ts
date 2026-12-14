import { marked } from 'marked';

export const markdownToHtml = (markdown: string): string =>
  marked.parse(markdown, { async: false });
