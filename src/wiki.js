// Links to Wikipedia. A name in CHECKED goes straight to that article. Any other goes through
// Wikipedia's own search, which opens the article if the title matches and lists the closest ones if not.
import { CHECKED } from './articles.js';

export function wiki(title) {
  const known = CHECKED[title];
  if (known) {
    const [page, section] = known.replaceAll(' ', '_').split('#');
    return `https://en.wikipedia.org/wiki/${encodeURIComponent(page)}${section ? `#${section}` : ''}`;
  }
  return `https://en.wikipedia.org/wiki/Special:Search?go=Go&search=${encodeURIComponent(title)}`;
}
