import { Marked, type Tokens } from 'marked';
import { DOC_SLUGS } from '#lib/docs.js';
import { SUPPORTED, type Lang } from '#lib/i18n/negotiate.js';

const RAW = import.meta.glob('/src/docs/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export interface DocPage {
	slug: string;
	lang: Lang;
	/** Language the content is actually in (en when the page isn't translated yet). */
	contentLang: Lang;
	title: string;
	html: string;
	toc: { id: string; text: string }[];
	text: string;
}

function source(lang: Lang, slug: string): string | null {
	return RAW[`/src/docs/${lang}/${slug}.md`] ?? null;
}

const slugify = (s: string): string =>
	s
		.toLowerCase()
		.replace(/<[^>]+>/g, '')
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-|-$/g, '');

const CALLOUTS: Record<string, string> = { NOTE: 'note', WARNING: 'warn', EXPERIMENTAL: 'exp' };
const ICON_INFO = '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>';
const ICON_WARN = '<path d="M12 9v4M12 17h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>';

function render(lang: Lang, slug: string, md: string, labels: Record<string, string>): Omit<DocPage, 'lang' | 'contentLang' | 'slug'> {
	const toc: { id: string; text: string }[] = [];
	let title = slug;
	const m = new Marked({ gfm: true });
	m.use({
		renderer: {
			html: () => '',
			heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, tok: Tokens.Heading) {
				const inner = this.parser.parseInline(tok.tokens);
				if (tok.depth === 1) {
					title = tok.text;
					return `<h1 style="font-size:46px;letter-spacing:-.03em">${inner}</h1>\n`;
				}
				const id = slugify(tok.text);
				if (tok.depth === 2) toc.push({ id, text: tok.text });
				return `<h${tok.depth} id="${id}">${inner}</h${tok.depth}>\n`;
			},
			link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, tok: Tokens.Link) {
				const inner = this.parser.parseInline(tok.tokens);
				let href = tok.href;
				// Relative links point at sibling docs pages in the same language.
				if (/^[a-z0-9-]+(#.*)?$/.test(href)) href = `/docs/${lang}/${href}`;
				const ext = /^https?:/.test(href) ? ' rel="noopener"' : '';
				return `<a href="${href}"${ext}>${inner}</a>`;
			},
			blockquote(this: { parser: { parse: (t: Tokens.Generic[]) => string } }, tok: Tokens.Blockquote) {
				const body = this.parser.parse(tok.tokens);
				const c = body.match(/^<p>\[!(NOTE|WARNING|EXPERIMENTAL)\]\s*/);
				if (!c) return `<blockquote>${body}</blockquote>`;
				const kind = CALLOUTS[c[1]];
				const rest = body.slice(c[0].length).replace(/^<\/p>\s*/, '');
				const icon = kind === 'warn' ? ICON_WARN : ICON_INFO;
				return `<div class="callout ${kind}" role="note"><span class="ci"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">${icon}</svg></span><span><b>${labels[c[1]]}</b>${rest.replace(/^<p>|<\/p>\s*$/g, '')}</span></div>\n`;
			},
			table(this: unknown, tok: Tokens.Table) {
				const cell = (c: Tokens.TableCell, h: boolean) =>
					`<${h ? 'th scope="col"' : 'td'}>${(this as { parser: { parseInline: (t: Tokens.Generic[]) => string } }).parser.parseInline(c.tokens)}</${h ? 'th' : 'td'}>`;
				const head = `<tr>${tok.header.map((c) => cell(c, true)).join('')}</tr>`;
				const rows = tok.rows.map((r) => `<tr>${r.map((c) => cell(c, false)).join('')}</tr>`).join('');
				return `<div class="tbl"><table style="min-width:0"><thead>${head}</thead><tbody>${rows}</tbody></table></div>\n`;
			}
		}
	});
	const html = m.parse(md, { async: false }) as string;
	const text = md
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/\[!(NOTE|WARNING|EXPERIMENTAL)\]/g, '')
		.replace(/[#>*`|[\]()_-]+/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
	return { title, html, toc, text };
}

export function getDoc(lang: Lang, slug: string, labels: Record<string, string>): DocPage | null {
	if (!DOC_SLUGS.includes(slug)) return null;
	const own = source(lang, slug);
	const md = own ?? source('en', slug);
	if (md === null) return null;
	const contentLang: Lang = own !== null ? lang : 'en';
	return { slug, lang, contentLang, ...render(contentLang, slug, md, labels) };
}

/** Titles of every page in a language (with English fallback), for nav and search. */
export function docIndex(lang: Lang, labels: Record<string, string>) {
	return DOC_SLUGS.map((slug) => {
		const d = getDoc(lang, slug, labels)!;
		return { slug, title: d.title, text: d.text.slice(0, 4000), toc: d.toc.map((h) => h.text) };
	});
}

export function translatedLangs(slug: string): Lang[] {
	return SUPPORTED.filter((l) => source(l, slug) !== null);
}
