const escapeText = (text) => text.replace(/[\\`*_[\]<>]/g, '\\$&');
const escapeLineStart = (line) => line.replace(/^(\s*)([#+-]|\d+(?=[.)]))/, '$1\\$2');
const isEmbed = (text) => /<(iframe|video|embed)\b/.test(text);

const wrap = (text, before, after = before) => {
  const [, leading, body, trailing] = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
  return body ? `${leading}${before}${body}${after}${trailing}` : text;
};

const marks = [
  ['italic', '*'],
  ['bold', '**'],
  ['strikethrough', '~~'],
  ['underline', '<u>', '</u>'],
];

const inline = (node) => {
  if (node.type === 'link') return `[${inlineAll(node.children)}](${node.url})`;
  if (node.code) return `\`${node.text}\``;
  return marks.reduce(
    (text, [mark, before, after]) => (node[mark] ? wrap(text, before, after) : text),
    escapeText(node.text),
  );
};

const inlineAll = (children) => children.map(inline).join('');

const plainText = (node) => node.text ?? node.children.map(plainText).join('');

const lines = (text) =>
  text
    .split('\n')
    .map((line) => escapeLineStart(line.trimStart()))
    .join('\\\n');

const listItems = (list, depth) => {
  let position = 0;
  return list.children
    .map((child) => {
      if (child.type === 'list') return listItems(child, depth + 1);
      position += 1;
      const marker = list.format === 'ordered' ? `${position}.` : '-';
      return `${'   '.repeat(depth)}${marker} ${inlineAll(child.children).replace(/\n/g, ' ')}`;
    })
    .join('\n');
};

const image = (block, mediaPath) =>
  `![${escapeText(block.image.alternativeText ?? '')}](${mediaPath(block.image)})`;

const renderers = {
  paragraph: (block) => {
    const raw = plainText(block);
    if (isEmbed(raw)) return raw;
    return raw.trim() ? lines(inlineAll(block.children)) : '<br>';
  },
  heading: (block) => `${'#'.repeat(block.level)} ${inlineAll(block.children).replace(/\n/g, ' ')}`,
  list: (block) => listItems(block, 0),
  quote: (block) => `> ${lines(inlineAll(block.children))}`,
  code: (block) =>
    isEmbed(plainText(block)) ? plainText(block) : `\`\`\`\n${plainText(block)}\n\`\`\``,
  image,
};

export const toMarkdown = (blocks, mediaPath) => {
  if (!blocks?.length) return undefined;
  const markdown = blocks
    .map((block) => {
      const render = renderers[block.type];
      if (!render) throw new Error(`Unsupported rich text block: ${block.type}`);
      return render(block, mediaPath);
    })
    .join('\n\n')
    .trim();
  return markdown || undefined;
};
