export function hideBrokenImage(e) {
  e.currentTarget.style.display = 'none';
}

/* The picture of an article, by its address. */
export const coverOf = (path) => `/images/covers/${path.split('/').pop()}.svg`;
