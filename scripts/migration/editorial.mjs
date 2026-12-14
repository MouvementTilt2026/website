import { inLiveOrder } from './page-order.mjs';
import { compact, pathOf } from './values.mjs';

const missingDescriptions = {
  'nous-decouvrir':
    'L’histoire du Mouvement Tilt, sa vision, son équipe et ses partenaires pour la transformation écologique et solidaire.',
  'se-mettre-en-mouvement':
    'Fondations et acteurs de la philanthropie : comment rejoindre le Mouvement Tilt et agir pour la transformation écologique.',
  'accompagnement-tilt':
    'Des accompagnements collectifs et gratuits pour aider les associations à bâtir leur transformation écologique et solidaire.',
};

export const mapPages = (pages, { picture }, mapBlock) =>
  pages.map((page) => [
    page.slug,
    compact({
      title: page.title,
      seo: page.seo
        ? compact({
            title: page.seo.metaTitle,
            description: page.seo.metaDescription,
            ...picture('image', page.seo.metaImage),
          })
        : missingDescriptions[page.slug] && {
            description: missingDescriptions[page.slug],
          },
      blocks: inLiveOrder(page.slug, page.content).map(mapBlock),
    }),
  ]);

const EMBED = /<iframe\b[^>]*?\bsrc="([^"]+)"[^>]*>\s*<\/iframe>/;
const SPACE_AROUND = /^\s+|\s+$/g;

// Videos pasted as HTML code in the previous tool become video blocks.
const textBlocks = (markdown, title, poster) =>
  (markdown ?? '').split(EMBED).flatMap((part, index) => {
    if (index % 2) return [compact({ type: 'video', title, url: part, poster: poster(part) })];
    const text = part.replace(SPACE_AROUND, '');
    return text ? [{ type: 'text', text }] : [];
  });

export const mapPosts = (posts, { picture, poster, richText }, draft) =>
  posts.map((post) => [
    post.slug,
    compact({
      title: post.title,
      summary: post.shortDescription,
      createdAt: post.createdAt,
      publishedAt: post.publishedAt ?? post.updatedAt,
      draft,
      ...picture('thumbnail', post.thumbnail),
      tags: post.tags?.map((tag) => tag.slug),
      blocks: post.content
        .filter((block) => block.__component !== 'blog.image' || block.image)
        .flatMap((block) =>
          block.__component === 'blog.image'
            ? [
                {
                  type: 'image',
                  ...compact({ ...picture('image', block.image), caption: block.text }),
                },
              ]
            : textBlocks(richText(block.text), post.title, poster),
        ),
    }),
  ]);

const siteLinks = [
  { label: 'Accessibilité', href: '/accessibilite' },
  { label: 'Plan du site', href: '/plan-du-site' },
];

export const mapSettings = (source, { richText, link }, { memberTagSlug }) => {
  const { config, membersPage, blogPage, postPage } = source;
  const { mainNav, footer, philanthropicBan, memberPage } = config;
  const menuLink = (item) => ({ ...link(item), style: undefined });
  const menuEntry = (item) =>
    compact({ ...menuLink(item), links: item.subnav?.map((child) => compact(menuLink(child))) });
  const links = (items) => items.map((item) => compact(menuLink(item)));

  return {
    navigation: { entries: mainNav.buttonNav.map(menuEntry) },
    footer: compact({
      headline: footer.haedline,
      legal: richText(footer.text),
      socials: footer.socials.map(({ type, url }) => ({ network: type, url })),
      columns: [links(footer.nav.buttonNav), [...links(footer.nav2), ...siteLinks]].map(
        (items) => ({ links: items }),
      ),
    }),
    banner: {
      title: philanthropicBan.title?.trim(),
      accent: philanthropicBan.accent,
      button: link(philanthropicBan.button),
    },
    'members-page': compact({
      title: membersPage.title,
      text: richText(membersPage.text),
      budgetTitle: membersPage.budgetTitle,
      budgetLink: membersPage.budgetLink,
      percentage: membersPage.percentage,
      rankTitle: membersPage.TitleMemberRank,
      ranks: membersPage.membersRank.map((rank) => memberTagSlug(rank.tag_member)),
      associationTitle: memberPage.associationTitle,
      associationText: memberPage.associationText,
    }),
    'blog-page': compact({ title: blogPage.title, text: richText(blogPage.text) }),
    'post-page': {
      callToAction: compact({
        title: postPage.banCta.title,
        text: postPage.banCta.text,
        dark: postPage.banCta.isDark,
        decorationColor: postPage.banCta.colorPaths,
        buttons: postPage.banCta.button.map((button) =>
          compact({ ...link(button), href: pathOf(button.pageLink) }),
        ),
      }),
    },
  };
};
