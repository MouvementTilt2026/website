import { describe, expect, it } from 'vitest';
import { renderMarkdown } from '../../src/components/ui/render-markdown';
import { youtubeEmbedUrl } from '../../src/domain/video/youtube';

describe('renderMarkdown', () => {
  it('neutralises raw HTML and script links, keeping line breaks and underline', () => {
    const html = renderMarkdown('<img onerror=x> <u>ok</u> [x](javascript:alert(1))', '/');

    expect(html).not.toMatch(/<img|javascript:/);
    expect(html).toContain('<u>ok</u>');
  });

  it('prefixes internal links with the base', () => {
    expect(renderMarkdown('[Blog](/blog)', '/website/')).toContain('href="/website/blog"');
  });

  it('does not turn indented lines into a code block', () => {
    expect(renderMarkdown('\t• Premier\n\n\t• Second', '/')).not.toContain('<code>');
  });

  it('keeps level 1 for the page title', () => {
    expect(renderMarkdown('# A', '/')).toContain('<h2>A</h2>');
  });

  it('closes heading level gaps for screen readers without changing the tags', () => {
    expect(renderMarkdown('### A\n#### B', '/', 2)).toContain('<h4 aria-level="3">B</h4>');
    expect(renderMarkdown('## A', '/', 2)).toContain('<h2>A</h2>');
  });
});

describe('youtubeEmbedUrl', () => {
  it('uses the privacy friendly domain for both YouTube address forms', () => {
    const expected = 'https://www.youtube-nocookie.com/embed/U08fjNAgEw0?autoplay=1&rel=0';

    expect(youtubeEmbedUrl('https://youtu.be/U08fjNAgEw0?si=abc')).toBe(expected);
    expect(youtubeEmbedUrl('https://www.youtube.com/watch?v=U08fjNAgEw0')).toBe(expected);
    expect(youtubeEmbedUrl('https://example.com/video')).toBeUndefined();
  });
});
