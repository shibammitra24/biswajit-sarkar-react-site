/* Distance from one card to the next in a horizontally scrolling track. */
export function cardStep(track) {
  const card = track.firstElementChild;
  if (!card) return 0;
  return card.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
}

export const maxScroll = (track) => track.scrollWidth - track.clientWidth;
