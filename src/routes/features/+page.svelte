<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import PageHero from '#lib/site/PageHero.svelte';
	import Callout from '#lib/site/Callout.svelte';
	import { t, type MessageKey } from '#lib/i18n/index.js';

	type F = [string, MessageKey, MessageKey, boolean?];
	const GROUPS: { id: string; h: MessageKey; p: MessageKey; link?: string; items: F[] }[] = [
		{
			id: 'gs', h: 'feat.g.gs', p: 'feat.g.gsP',
			items: [
				['4K', 'feat.res', 'feat.resP', true], ['fps', 'feat.fps', 'feat.fpsP', true], ['AV1', 'feat.codec', 'feat.codecP', true],
				['HDR', 'feat.hdr', 'feat.hdrP', true], ['~', 'feat.adapt', 'feat.adaptP', true], ['↑', 'feat.up', 'feat.upP', true],
				['dB', 'feat.audio', 'feat.audioP', true], ['⫿', 'feat.coop', 'feat.coopP', true]
			]
		},
		{
			id: 'rd', h: 'feat.g.rd', p: 'feat.g.rdP',
			items: [
				['⧉', 'feat.tabs', 'feat.tabsP'], ['◫', 'feat.split', 'feat.splitP'], ['▭', 'feat.mon', 'feat.monP'],
				['⇅', 'feat.files', 'feat.filesP'], ['⎘', 'feat.clip', 'feat.clipP'], ['…', 'feat.chat', 'feat.chatP'],
				['◉', 'feat.voice', 'feat.voiceP'], ['◎', 'feat.watch', 'feat.watchP'], ['✋', 'feat.back', 'feat.backP'],
				['⇄', 'feat.switch', 'feat.switchP']
			]
		},
		{
			id: 'sc', h: 'feat.g.sc', p: 'feat.g.scP', link: '/security',
			items: [
				['E2E', 'feat.e2e', 'feat.e2eP'], ['PAKE', 'feat.pake', 'feat.pakeP'], ['***', 'feat.pw', 'feat.pwP'],
				['?', 'feat.allow', 'feat.allowP'], ['✓', 'feat.trusted', 'feat.trustedP'], ['⏻', 'feat.unattended', 'feat.unattendedP'],
				['2FA', 'feat.totp', 'feat.totpP'], ['⇢', 'feat.blind', 'feat.blindP']
			]
		},
		{
			id: 'nw', h: 'feat.g.nw', p: 'feat.g.nwP',
			items: [
				['ID', 'feat.noacc', 'feat.noaccP'], ['NAT', 'feat.nat', 'feat.natP'], ['VPN', 'feat.vpn', 'feat.vpnP'],
				['LAN', 'feat.lan', 'feat.lanP'], ['⇢', 'feat.fallback', 'feat.fallbackP'], ['⌂', 'feat.selfhost', 'feat.selfhostP'],
				['↻', 'feat.updates', 'feat.updatesP']
			]
		}
	];
</script>

{#snippet flist(items: F[])}
	<div class="flist">
		{#each items as [ico, b, p, cy] (b)}
			<div>
				<span class="ico mono" class:cy style="font-size:{ico.length > 2 ? 11 : 12}px" aria-hidden="true">{ico}</span>
				<span><b>{$t(b)}</b><p>{#if b === 'feat.selfhost'}<a href="/self-host">{$t(p)}</a>{:else}{$t(p)}{/if}</p></span>
			</div>
		{/each}
	</div>
{/snippet}

<Seo title={$t('meta.features.title')} description={$t('meta.features.desc')} path="/features" />

<PageHero crumb={$t('nav.features')} title={$t('feat.title')} lede={$t('feat.lede')}>
	<nav class="toc" aria-label={$t('feat.toc')}>
		<a class="chip" href="#gs">{$t('feat.g.gs')}</a><a class="chip" href="#ct">{$t('feat.g.ct')}</a><a class="chip" href="#rd"
			>{$t('feat.g.rd')}</a
		><a class="chip" href="#sc">{$t('feat.g.sc')}</a><a class="chip" href="#nw">{$t('feat.g.nw')}</a>
	</nav>
</PageHero>

<div class="wrap">
	{#each GROUPS as g, i (g.id)}
		<section class="grp" id={g.id} aria-labelledby="{g.id}-h">
			<div class="grp-h">
				<span class="idx">0{i < 1 ? 1 : i + 2}</span><h2 id="{g.id}-h">{$t(g.h)}</h2>
				<p style="color:var(--text-muted)">{#if g.link}<a href={g.link}>{$t(g.p)}</a>{:else}{$t(g.p)}{/if}</p>
			</div>
			{@render flist(g.items)}
		</section>
		{#if g.id === 'gs'}
			<section class="grp" id="ct" aria-labelledby="ct-h">
				<div class="grp-h"><span class="idx">02</span><h2 id="ct-h">{$t('feat.g.ct')}</h2><p style="color:var(--text-muted)">{$t('feat.g.ctP')}</p></div>
				<div style="display:flex;flex-direction:column;gap:20px">
					{@render flist([['in', 'feat.anyPad', 'feat.anyPadP', true], ['out', 'feat.sees', 'feat.seesP', true]])}
					<div class="tile" style="gap:14px">
						<h3>{$t('feat.ds')}</h3>
						<div class="toc">
							<span class="chip acc">{$t('game.pad.trig')}</span><span class="chip acc">{$t('game.pad.hapt')}</span><span class="chip acc"
								>{$t('game.pad.light')}</span
							><span class="chip acc">{$t('game.pad.spk')}</span><span class="chip acc">{$t('game.pad.gyro')}</span><span class="chip acc"
								>{$t('game.pad.touch')}</span
							>
						</div>
					</div>
					<Callout kind="warn" title={$t('feat.macHost')}>{$t('feat.macHostP')}</Callout>
				</div>
			</section>
		{/if}
	{/each}
</div>
