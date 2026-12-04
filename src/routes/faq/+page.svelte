<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import PageHero from '#lib/site/PageHero.svelte';
	import { LINK_VARS } from '#lib/site/links.js';
	import { t, type MessageKey } from '#lib/i18n/index.js';

	const G: { h: MessageKey; items: [MessageKey, MessageKey | null, boolean][] }[] = [
		{ h: 'faq.g.basics', items: [['faq.free.q', 'faq.free.a', true], ['faq.account.q', 'faq.account.a', true], ['faq.done.q', 'faq.done.a', false]] },
		{ h: 'faq.g.privacy', items: [['faq.see.q', 'faq.see.a', true], ['faq.relay.q', 'faq.relay.a', false], ['faq.unsigned.q', 'faq.unsigned.a', false]] },
		{ h: 'faq.g.setup', items: [['faq.own.q', 'faq.own.a', false], ['faq.hw.q', null, true]] },
		{ h: 'faq.g.help', items: [['faq.bug.q', null, true]] }
	];
	const HW: [string, MessageKey][] = [
		['Windows 11 · NVIDIA', 'faq.hw.tested'],
		['Windows on ARM · Snapdragon', 'faq.hw.tested'],
		['Windows 10 · NVIDIA MX230', 'faq.hw.soft'],
		['Linux · KDE Wayland · AMD + NVIDIA', 'faq.hw.tested'],
		['Raspberry Pi · Orange Pi 5', 'faq.hw.tested'],
		['PS5', 'faq.hw.tested']
	];
</script>

<Seo title={$t('meta.faq.title')} description={$t('meta.faq.desc')} path="/faq" />

<PageHero crumb={$t('foot.faq')} title={$t('faq.page.title')} lede={$t('faq.page.ledeHtml', LINK_VARS)} ledeHtml />

<div class="wrap">
	{#each G as g, i (g.h)}
		<section class="grp" aria-labelledby="q{i}">
			<div class="grp-h"><span class="idx">0{i + 1}</span><h2 id="q{i}">{$t(g.h)}</h2></div>
			<div class="faq1" style="border-top:1px solid var(--border)">
				{#each g.items as [q, a, open] (q)}
					<details {open}>
						<summary>{$t(q)}<span class="pm" aria-hidden="true"></span></summary>
						<div class="a">
							{#if q === 'faq.hw.q'}
								<div class="tbl">
									<table style="min-width:520px">
										<thead><tr><th scope="col">{$t('faq.hw.system')}</th><th scope="col">{$t('faq.hw.result')}</th></tr></thead>
										<tbody>
											{#each HW as [sys, res] (sys)}<tr><th scope="row">{sys}</th><td class="ok-c">{$t(res)}</td></tr>{/each}
											<tr><th scope="row">{$t('faq.hw.untestedRow')}</th><td class="q-c">{$t('faq.hw.untested')}</td></tr>
										</tbody>
									</table>
								</div>
								<p style="font-size:14.5px">{$t('faq.hw.more')}</p>
							{:else if q === 'faq.bug.q'}
								<p>{@html $t('faq.bug.aHtml', LINK_VARS)}</p>
								<ol style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:6px">
									{#each ['faq.bug.1', 'faq.bug.2', 'faq.bug.3', 'faq.bug.4', 'faq.bug.5'] as const as k (k)}<li>{$t(k)}</li>{/each}
								</ol>
							{:else if a}
								<p>
									{$t(a)}
									{#if q === 'faq.relay.q'}<a href="/privacy">{$t('foot.privacy')} →</a>{/if}
									{#if q === 'faq.own.q'}<a href="/self-host">{$t('nav.selfhost')} →</a>{/if}
								</p>
							{/if}
						</div>
					</details>
				{/each}
			</div>
		</section>
	{/each}
</div>
