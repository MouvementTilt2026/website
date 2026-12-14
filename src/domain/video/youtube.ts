const VIDEO_ID = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/;

export const youtubeEmbedUrl = (url: string): string | undefined => {
  const id = VIDEO_ID.exec(url)?.[1];
  return id && `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
};
