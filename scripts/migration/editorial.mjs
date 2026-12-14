import { inLiveOrder } from './page-order.mjs';
import { compact, pathOf } from './values.mjs';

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
        : undefined,
      blocks: inLiveOrder(page.slug, page.content).map(mapBlock),
    }),
  ]);

export const mapPosts = (posts, { picture, richText }, draft) =>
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
        .map((block) =>
          block.__component === 'blog.image'
            ? {
                type: 'image',
                ...compact({ ...picture('image', block.image), caption: block.text }),
              }
            : { type: 'text', ...compact({ text: richText(block.text) }) },
        ),
    }),
  ]);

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
      columns: [links(footer.nav.buttonNav), links(footer.nav2)].map((items) => ({ links: items })),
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
