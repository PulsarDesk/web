/* Docs navigation. Pages are Markdown files in src/docs/<lang>/<slug>.md; a page missing
   in a language falls back to English with a notice. `index` is the docs home. */

import type { MessageKey } from '#lib/i18n/index.js';

export const DOC_GROUPS: { key: MessageKey; slugs: string[] }[] = [
	{ key: 'docs.g.start', slugs: ['index', 'install', 'first-connection'] },
	{ key: 'docs.g.use', slugs: ['game-streaming', 'controllers', 'remote-desktop'] },
	{ key: 'docs.g.secnet', slugs: ['security-model', 'network', 'self-host'] },
	{ key: 'docs.g.help', slugs: ['report-a-bug', 'build-from-source', 'contribute'] }
];

export const DOC_SLUGS: string[] = DOC_GROUPS.flatMap((g) => g.slugs);

export const docPath = (lang: string, slug: string): string => (slug === 'index' ? `/docs/${lang}` : `/docs/${lang}/${slug}`);
