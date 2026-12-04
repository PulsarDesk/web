import { Marked } from 'marked';

/** Markdown → HTML for release notes and docs. Raw HTML in the source is dropped. */
const md = new Marked({ gfm: true, breaks: false });
md.use({
	renderer: {
		html: () => ''
	}
});

export function renderMarkdown(src: string): string {
	return md.parse(src, { async: false }) as string;
}
