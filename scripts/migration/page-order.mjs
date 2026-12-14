// The Strapi export does not keep the block order shown online; positions were read on the live site.
const liveOrder = {
  home: [10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 11],
  'nous-decouvrir': [7, 0, 6, 5, 4, 2, 3],
  'se-mettre-en-mouvement': [6, 5, 4, 3, 2, 1, 0],
  'accompagnement-tilt': [1, 2, 3, 4, 5, 6, 7, 8, 0],
};

export const inLiveOrder = (slug, blocks) => {
  const order = liveOrder[slug];
  return order ? order.map((index) => blocks[index]) : blocks;
};
