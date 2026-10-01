import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  draft: z.boolean().optional(),
  title: z.string(),
  deck: z.string(),
  date: z.string(),
  issue: z.string(),
  topic: z.string(),
  readTime: z.string(),
  tags: z.array(z.string()).optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  translationSlug: z.string().optional(),
  articleDOI: z.string().optional(),
  theSmallPrint: z.string().optional(),
  paperTitle: z.string().optional(),
  paperAuthors: z.string().optional(),
  paperJournal: z.string().optional(),
  paperYear: z.string().optional(),
  paperDOI: z.string().optional(),
  paperURL: z.string().optional(),
  // Filename (no extension) of the same-language letter from the editor that accompanies this issue.
  letterSlug: z.string().optional(),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: articleSchema,
});

const articlesEs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles-es' }),
  schema: articleSchema,
});

// Letters from the editor: personal, reflective pieces by Diana that accompany an issue.
// Same filename convention as articles (`issue-NN-<slug>.md`), one file per language.
const letterSchema = z.object({
  draft: z.boolean().optional(),
  title: z.string(),
  deck: z.string(),
  date: z.string(),
  issue: z.string(),
  readTime: z.string(),
  translationSlug: z.string().optional(),
  // Filename (no extension) of the same-language article this letter accompanies.
  articleSlug: z.string().optional(),
});

const letters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/letters' }),
  schema: letterSchema,
});

const lettersEs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/letters-es' }),
  schema: letterSchema,
});

export const collections = { articles, articlesEs, letters, lettersEs };
