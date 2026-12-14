// Fitted on the hand-placed points of the original map outline.
const scale = { x: 40.93, y: -62.565 };
const origin = { x: 222.81, y: 3201.24 };

const roundTo = (value: number, digits: number) => Math.round(value * 10 ** digits) / 10 ** digits;

export const projectOnMap = (latitude: number, longitude: number) => ({
  x: roundTo(scale.x * longitude + origin.x, 1),
  y: roundTo(scale.y * latitude + origin.y, 1),
});

export const locateFromMap = (x: number, y: number) => ({
  latitude: roundTo((y - origin.y) / scale.y, 4),
  longitude: roundTo((x - origin.x) / scale.x, 4),
});
