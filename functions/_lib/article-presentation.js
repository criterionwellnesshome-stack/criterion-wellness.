// Shared blog article presentation helpers (short cover titles & reader-facing excerpts)

export const ARTICLE_OVERRIDES = {
  'irregular-periods-and-what-your-menstrual-cycle-may-be-telling-you': {
    coverTitle: 'Irregular periods',
    excerpt:
      "What a changing cycle can say about ovulation, hormones and lifestyle, and when it's worth getting checked.",
  },
  semenanalysis: {
    coverTitle: 'Reading a semen analysis',
    excerpt:
      'What each line of a semen analysis report means, and why one result is rarely the whole story.',
  },
};

const TRAILING_CONNECTORS = new Set([
  'and',
  'or',
  'of',
  'the',
  'to',
  'a',
  'an',
  'for',
  'in',
  'on',
  'with',
  'what',
  'may',
  'your',
]);

export function deriveCoverTitle(title) {
  const words = String(title || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4);

  while (words.length > 2 && TRAILING_CONNECTORS.has(words[words.length - 1].toLowerCase())) {
    words.pop();
  }

  return words.join(' ');
}

export function enrichArticle(article) {
  if (!article) return article;
  const override = ARTICLE_OVERRIDES[article.slug] || {};
  const coverTitle =
    article.cover_title || override.coverTitle || deriveCoverTitle(article.title);
  const excerpt =
    article.excerpt || override.excerpt || article.summary || article.seo_description || '';

  return {
    ...article,
    coverTitle,
    excerpt,
  };
}
