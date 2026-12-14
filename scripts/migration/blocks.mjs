import { compact, normalizeUrl } from './values.mjs';

export const createBlockMapper = ({ picture, richText, link, poster }, associationSlug) => {
  const cards = (list, extra) =>
    list?.map((card) =>
      compact({
        title: card.title,
        subtitle: card.subtitle,
        text: typeof card.text === 'string' ? card.text : richText(card.text),
        ...picture('icon', card.icon),
        ...extra?.(card),
      }),
    );
  const header = (block) => ({ title: block.title, subtitle: block.subtitle });

  const mappers = {
    'content.hero': (b) => ['hero', { ...header(b), text: b.text, ...picture('image', b.image) }],
    'content.hero2': (b) => [
      'hero2',
      {
        ...header(b),
        text: richText(b.text),
        button: link(b.button),
        ...picture('image', b.image1),
        ...picture('secondImage', b.image2),
      },
    ],
    'content.hero-discover': (b) => [
      'heroDiscover',
      { ...header(b), ...picture('cover', b.cover), cards: cards(b.cardIllu) },
    ],
    'content.hero-movement': (b) => [
      'heroMovement',
      {
        ...header(b),
        text: b.text,
        listTitle: b.titleList,
        ...picture('cover', b.cover),
        cards: cards(b.cardIllu),
      },
    ],
    'content.section-cta': (b) => [
      'callToAction',
      {
        title: b.title,
        text: b.text,
        dark: Boolean(b.isDark),
        decorationColor: b.colorPaths,
        buttons: b.button.map(link),
      },
    ],
    'content.ban-cards-illu': (b) => [
      'linkBanner',
      {
        ...header(b),
        links: b.link.map((item) =>
          compact({ label: item.text, href: item.link, ...picture('icon', item.icon) }),
        ),
      },
    ],
    'content.section-manifeste': (b) => [
      'manifesto',
      { title: b.title, text: b.text, button: link(b.button), ...picture('image', b.image) },
    ],
    'content.timeline': (b) => [
      'timeline',
      {
        title: b.title,
        entries: b.date.map((entry) =>
          compact({
            year: entry.year,
            title: entry.title,
            text: richText(entry.text),
            ...picture('image', entry.cover),
          }),
        ),
      },
    ],
    'content.team': (b) => [
      'team',
      {
        groups: b.teamSection.map((group) => ({
          title: group.title,
          people: group.member.map((person) =>
            compact({
              name: person.name,
              organization: person.organization,
              role: person.role,
              ...picture('photo', person.image),
            }),
          ),
        })),
      },
    ],
    'content.section-video': (b) => [
      'video',
      {
        title: b.title,
        text: richText(b.text),
        url: b.url,
        decoration: b.decoration,
        ...compact({ poster: poster(b.url) }),
      },
    ],
    'content.section-accordion': (b) => ['accordion', { title: b.title, cards: cards(b.card) }],
    'content.section2-boxes': (b) => [
      'offers',
      {
        ...header(b),
        decoration: b.decoration,
        cards: cards(b.card, (card) => ({
          tag: card.tag,
          button: link(card.button),
          ...picture('illustration', card.illustration),
        })),
      },
    ],
    'content.section-cards': (b) => [
      'cards',
      {
        ...header(b),
        dark: b.isDark,
        showDecoration: b.showDecoration,
        cards: cards(b.card, (card) => picture('image', card.image)),
      },
    ],
    'content.section-cards-rich-txt': (b) => [
      'richCards',
      { title: b.title, cards: cards(b.card) },
    ],
    'content.section-partners': (b) => [
      'partners',
      {
        title: b.title,
        partners: b.partner.map((partner) =>
          compact({
            name: partner.name,
            text: partner.text,
            url: normalizeUrl(partner.url),
            ...picture('logo', partner.logo),
          }),
        ),
      },
    ],
    'content.section-vertical-list': (b) => [
      'verticalList',
      { title: b.title, cards: cards(b.card), ...picture('image', b.image) },
    ],
    'content.section-horizontal-list': (b) => [
      'horizontalList',
      { ...header(b), cards: cards(b.card) },
    ],
    'content.secton-testimonials': (b) => [
      'testimonials',
      {
        title: b.title,
        testimonials: b.testomonial.map((item) =>
          compact({
            quote: item.text,
            author: item.author?.trim(),
            organization: item.company,
            ...picture('photo', item.photo),
            ...picture('logo', item.logo),
          }),
        ),
      },
    ],
    'content.section-logos': (b) => [
      'logos',
      {
        ...header(b),
        dark: b.isDark,
        logos: b.logo.map((item) =>
          compact({ name: item.name, url: normalizeUrl(item.url), ...picture('logo', item.logo) }),
        ),
      },
    ],
    'content.section-companies': (b) => [
      'companies',
      {
        title: b.title,
        text: b.text,
        associations: b.companyCard
          .filter((card) => card.association)
          .map((card) => associationSlug(card.association)),
      },
    ],
    'content.section-list-columns': (b) => ['columnList', { title: b.title, cards: cards(b.card) }],
  };

  return (block) => {
    const mapper = mappers[block.__component];
    if (!mapper) throw new Error(`Unsupported page block: ${block.__component}`);
    const [type, fields] = mapper(block);
    return { type, ...compact(fields) };
  };
};
