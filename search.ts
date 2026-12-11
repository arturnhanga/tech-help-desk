import type { ProblemItem } from './types';

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export interface SearchResult {
  problem: ProblemItem;
  score: number;
}

export function searchProblems(
  problems: ProblemItem[],
  query: string,
  categoryFilter?: string
): ProblemItem[] {
  const normalizedQuery = normalizeText(query);

  const filteredByCategory = categoryFilter
    ? problems.filter((item) => item.categoryId === categoryFilter)
    : problems;

  if (!normalizedQuery) {
    return filteredByCategory;
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  const scored: SearchResult[] = [];

  for (const problem of filteredByCategory) {
    const titleNorm = normalizeText(problem.title);
    const categoryNorm = normalizeText(problem.categoryName);
    const shortNorm = normalizeText(problem.shortDescription);
    const descNorm = normalizeText(problem.description);
    const keywordsNorm = problem.keywords.map(normalizeText).join(' ');
    const symptomsNorm = problem.symptoms.map(normalizeText).join(' ');
    const causesNorm = problem.causes.map(normalizeText).join(' ');

    const combined = `${titleNorm} ${categoryNorm} ${keywordsNorm} ${symptomsNorm} ${shortNorm} ${descNorm} ${causesNorm}`;

    const matchesAllTokens = tokens.every((token) => combined.includes(token));
    if (!matchesAllTokens) continue;

    let score = 0;
    if (titleNorm.includes(normalizedQuery)) score += 100;
    if (categoryNorm.includes(normalizedQuery)) score += 40;
    if (keywordsNorm.includes(normalizedQuery)) score += 60;

    for (const token of tokens) {
      if (titleNorm.includes(token)) score += 30;
      if (keywordsNorm.includes(token)) score += 20;
      if (symptomsNorm.includes(token)) score += 12;
      if (categoryNorm.includes(token)) score += 10;
      if (shortNorm.includes(token)) score += 8;
      if (causesNorm.includes(token)) score += 6;
    }

    scored.push({ problem, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.problem);
}

export function getSearchSuggestions(
  problems: ProblemItem[],
  query: string,
  limit = 6
): ProblemItem[] {
  const normalizedQuery = normalizeText(query);
  if (normalizedQuery.length < 2) return [];
  return searchProblems(problems, query).slice(0, limit);
}
