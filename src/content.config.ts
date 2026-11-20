import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/works' }),
	schema: z.object({
		title: z.string(),
	}),
});

export const collections = { works };
