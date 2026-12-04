# Pulsar website (pulsardesk.com)

Marketing site + docs — GitHub repo **PulsarDesk/web** (local dir is `website/`). See
the umbrella `../CLAUDE.md` for the product.

- **Stack:** SvelteKit 3 (Svelte 5) · TypeScript · **SSR on Cloudflare Workers**
  via `@sveltejs/adapter-cloudflare` + `wrangler.jsonc` (worker `pulsar-website`). NOT
  prerendered — SSR reads the language cookie per request. Deployed by Cloudflare Workers
  Builds on every push to `main`.
- **Package manager:** bun, never npm.
- **Design:** ported from the "pulsardesk.com redesign" design (claude.ai artifact) into
  `src/app.css` (tokens on `:root`, dark = `:root[data-theme=dark]`, layout on `.pd` with
  container queries). Fonts are self-hosted (`@fontsource*`), no third-party requests.
- **i18n:** `src/lib/i18n/messages/{en,tr,kk,ru}.ts`. **EN is the source**: add a key to
  `en.ts` first (it defines `MessageKey`), then the others; missing keys fall back to EN.
  Keys ending in `Html` are rendered with `{@html}`. Language = `pulsar-lang` cookie →
  Accept-Language → EN (`negotiate.ts`, `hooks.server.ts`); `?lang=xx` sets it without JS.
- **Docs:** Markdown in `src/docs/<lang>/<slug>.md`, nav order in `src/lib/docs.ts`,
  rendered by `src/lib/server/docs.ts` (callouts: `> [!NOTE]`, `> [!WARNING]`,
  `> [!EXPERIMENTAL]`). URLs `/docs/<lang>/<slug>`; a missing translation shows EN with a
  notice. Add a page = add the EN file + its slug in `docs.ts`.
- **Data:** `src/lib/server/api.ts` reads the API (`PulsarDesk/api`, env `PULSAR_API`,
  default `https://api.pulsardesk.com`, declared in `src/env.ts`) and falls back to the
  GitHub API. Download buttons go through `api…/download/…` (counted per day) only when the
  API answered, else straight to GitHub. `src/lib/releases.ts` file rules must match
  `AssetClassifier` in the api repo. `/status` polls `api…/status` from the browser.
- **Compare table:** `src/lib/compare.ts` — every competitor cell has a vendor source URL
  and the table carries an "as of" date. Re-check cells before bumping `AS_OF`.
- **Privacy rule:** no analytics, no third-party scripts or fonts. Copy: direct **P2P first,
  automatic relay fallback**, E2E always, no account, no telemetry.

```bash
bun install && bun run dev
bun run check       # svelte-check
bun run test        # Vitest
bun run test:e2e    # Playwright (builds + wrangler preview on :4173)
bunx wrangler dev --port 4173 --var PULSAR_API:http://localhost:8088   # against a local API
```

Stop `wrangler dev` before `bun run build` on Windows (it locks `.svelte-kit/cloudflare`).
