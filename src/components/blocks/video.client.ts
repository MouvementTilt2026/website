document.querySelectorAll<HTMLElement>('[data-video]').forEach((player) => {
  player.querySelector('[data-video-play]')?.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = player.dataset['video']!;
    frame.title = player.dataset['title']!;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.className = 'absolute inset-0 h-full w-full';
    player.replaceChildren(frame);
    frame.focus();
  });
});
