<script lang="ts">
	import Seo from '#lib/site/Seo.svelte';
	import Mark from '#lib/site/Mark.svelte';
	import Ico from '#lib/site/Ico.svelte';
	import CompareTable from '#lib/site/CompareTable.svelte';
	import { GH_ORG } from '#lib/site/links.js';
	import { t } from '#lib/i18n/index.js';
	import { OS_NAMES, primaryFor } from '#lib/downloads.js';
	import { HOME_ROWS } from '#lib/compare.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const dl = $derived(primaryFor(data.os, data.latest, data.apiBase));
	const osName = $derived(OS_NAMES[data.os]);
	const heroHref = $derived(dl ? dl.primary.href : '/download');

	const PLAT: [string, string, string][] = [
		['plat.windows', 'plat.win.b', 'plat.win.s'],
		['plat.macos', 'plat.mac.b', 'plat.mac.s'],
		['plat.linux', 'plat.linux.b', 'plat.linux.s'],
		['plat.opi5', 'plat.opi5.b', 'plat.opi5.s'],
		['plat.android', 'plat.android.b', 'plat.android.s'],
		['plat.ps5', 'plat.ps5.b', 'plat.ps5.s']
	];
	const SPEC = [
		['game.k.res', 'game.v.res', 'game.d.res', ''],
		['game.k.fps', 'game.v.fps', 'game.d.fps', ''],
		['game.k.codec', 'game.v.codec', 'game.d.codec', ''],
		['game.k.hdr', 'game.v.hdr', 'game.d.hdr', ''],
		['game.k.up', 'game.v.up', 'game.d.up', 'wide'],
		['game.k.audio', 'game.v.audio', 'game.d.audio', 'wide']
	] as const;
	const FAQ = [
		['faq.free.q', 'faq.free.a', true],
		['faq.account.q', 'faq.account.a', true],
		['faq.see.q', 'faq.see.a', false],
		['faq.done.q', 'faq.done.a', false]
	] as const;
</script>

<Seo title={$t('meta.home.title')} description={$t('meta.home.desc')} />

<section class="hero" id="top">
	<svg class="rings" viewBox="0 0 1200 1200" fill="none" aria-hidden="true"
		><circle cx="600" cy="600" r="590" style="stroke:var(--accent)" stroke-width="1" opacity=".08" /><circle
			cx="600"
			cy="600"
			r="470"
			style="stroke:var(--accent)"
			stroke-width="1"
			opacity=".12"
		/><circle cx="600" cy="600" r="350" style="stroke:var(--accent)" stroke-width="1.2" opacity=".16" /><circle
			cx="600"
			cy="600"
			r="230"
			style="stroke:var(--cyan)"
			stroke-width="1.2"
			opacity=".22"
		/></svg
	>
	<div class="wrap">
		<div style="display:flex;flex-direction:column;gap:28px;position:relative">
			<span class="eyebrow">{$t('home.eyebrow')}</span>
			<h1>{$t('home.title1')} <em>{$t('home.title2')}</em></h1>
			<p class="lede">{$t('home.lede')}</p>
			<div class="cta-row">
				<a class="btn btn-p btn-lg" href={heroHref} data-testid="hero-dl"
					><Ico name="download" width={2} />{dl ? $t('home.dlFor', { os: osName }) : $t('home.dlFree')}</a
				>
				<a class="btn btn-g btn-lg" href={GH_ORG}>{$t('home.source')}</a>
			</div>
			<div class="facts">
				<span class="chip">Windows</span><span class="chip">macOS</span><span class="chip">Linux</span><span class="chip"
					>Android</span
				><span class="chip">PS5</span>
				<span class="chip warn"><span class="dot"></span>{$t('home.alphaChip')}</span>
			</div>
		</div>

		<div style="position:relative;padding-bottom:40px">
			<div class="win" role="img" aria-label={$t('home.mockAria')}>
				<div class="win-bar"><i></i><i></i><i></i><span>{$t('mock.title')}</span></div>
				<div class="app">
					<div class="side">
						<div class="brand" style="font-size:15px;padding:4px 8px 14px"><Mark size={22} />Pulsar</div>
						<b class="on"><Ico name="link" size={16} />{$t('mock.connect')}</b>
						<b><Ico name="monitor" size={16} />{$t('mock.devices')}</b>
						<b><Ico name="pad" size={16} />{$t('mock.gaming')}</b>
						<b><Ico name="gear" size={16} />{$t('mock.settings')}</b>
						<div class="sid">
							<div class="cap" style="margin-bottom:6px">{$t('mock.yourId')}</div>
							<div class="mono" style="font-size:13.5px;font-weight:500">482 917 305</div>
						</div>
					</div>
					<div class="main">
						<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap">
							<div>
								<div style="font:600 24px/1 var(--f-d);letter-spacing:-.02em">{$t('mock.connect')}</div>
								<div style="font-size:12.5px;color:var(--text-muted);margin-top:6px">{$t('mock.sub')}</div>
							</div>
							<div class="seg"><span class="on">{$t('mock.remote')}</span><span>{$t('mock.game')}</span></div>
						</div>
						<div class="cards">
							<div class="card">
								<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
									<span class="cap">{$t('mock.allow')}</span><span class="chip ok" style="font-size:11px;padding:4px 8px"
										><span class="dot"></span>{$t('mock.ready')}</span
									>
								</div>
								<div class="lbl">{$t('mock.deviceId')}</div>
								<div class="mono" style="font-size:22px;font-weight:500;letter-spacing:.04em">482 917 305</div>
								<div style="height:1px;background:var(--border);margin:14px 0"></div>
								<div class="lbl">{$t('mock.otp')}</div>
								<div class="mono" style="font-size:18px;font-weight:500;letter-spacing:.12em">7yf2-qk</div>
							</div>
							<div class="card" style="display:flex;flex-direction:column">
								<span class="cap" style="margin-bottom:14px">{$t('mock.connectTo')}</span>
								<div class="lbl">{$t('mock.deviceId')}</div>
								<div class="field">000 000 000</div>
								<span class="btn btn-p" style="margin-top:10px;min-height:38px;font-size:13.5px">{$t('mock.connect')}</span>
								<div class="lbl" style="margin-top:14px">{$t('mock.recent')}</div>
								<div style="display:flex;align-items:center;gap:8px;font-size:12.5px">
									<span
										style="width:24px;height:24px;border-radius:7px;background:var(--accent-soft);color:var(--accent-ink);display:grid;place-items:center;font-weight:700;font-size:10px"
										>GR</span
									>{$t('mock.rig')}<span class="mono" style="margin-left:auto;color:var(--text-faint);font-size:11px">731 204 958</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="stream" role="img" aria-label={$t('home.streamAria')}>
				<div class="screen">
					<div class="toolbar">
						<span><Ico name="monitor" size={15} /></span>
						<span><Ico name="pad" size={15} /></span>
						<span><Ico name="chat" size={15} /></span>
						<span><Ico name="folder" size={15} /></span>
						<span class="red"><Ico name="close" size={15} width={2} /></span>
					</div>
					<span class="mono" style="position:absolute;left:12px;bottom:10px;font-size:11px;color:oklch(0.9 0.02 230)"
						>{$t('mock.streamLabel')}</span
					>
				</div>
			</div>
		</div>
	</div>
</section>

<div class="plat" role="list" aria-label={$t('home.platformsAria')}>
	{#each PLAT as [n, b, s] (n)}
		<div role="listitem"><span class="eyebrow">{$t(n as never)}</span><b>{$t(b as never)}</b><small>{$t(s as never)}</small></div>
	{/each}
	<div role="listitem" style="background:var(--bg-tint)">
		<span class="eyebrow">iOS</span><b style="color:var(--text-muted)">{$t('plat.ios.b')}</b><small>{$t('plat.ios.s')}</small>
	</div>
</div>

<section class="sec" aria-labelledby="how-h">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('how.idx')}</span><h2 id="how-h">{$t('how.title')}</h2></div>
			<p>{$t('how.p')}</p>
		</div>
		<div class="steps">
			<div><span class="stepn">1</span><h3 style="font-size:22px">{$t('how.s1')}</h3><p style="color:var(--text-muted)">{$t('how.s1p')}</p></div>
			<div>
				<span class="stepn">2</span><h3 style="font-size:22px">{$t('how.s2')}</h3>
				<div style="display:flex;gap:8px;flex-wrap:wrap">
					<span class="chip mono" style="font-size:14px">482 917 305</span><span class="chip mono" style="font-size:14px">7yf2-qk</span>
				</div>
			</div>
			<div><span class="stepn">3</span><h3 style="font-size:22px">{$t('how.s3')}</h3><p style="color:var(--text-muted)">{$t('how.s3p')}</p></div>
		</div>
	</div>
</section>

<section class="band" id="features" aria-labelledby="g-h">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px">
				<span class="idx">{$t('game.idx')}</span><h2 id="g-h" style="font-size:48px">{$t('game.title')}</h2>
			</div>
			<p>{$t('game.p')}</p>
		</div>
		<div class="spec">
			{#each SPEC as [k, v, d, cls] (k)}
				<div class={cls}><span class="k">{$t(k)}</span><span class="v">{$t(v)}</span><span class="d">{$t(d)}</span></div>
			{/each}
		</div>
		<div class="pad">
			<div style="display:flex;flex-direction:column;gap:14px">
				<span class="idx">{$t('game.pad.idx')}</span>
				<h3>{$t('game.pad.title')}</h3>
				<p style="color:var(--band-muted)">{$t('game.pad.p')}</p>
			</div>
			<div style="display:flex;flex-direction:column;gap:20px">
				<div class="pills"><span class="c">Xbox 360</span><span class="c">DualShock 4</span><span class="c">DualSense</span></div>
				<div class="pills">
					<span>{$t('game.pad.trig')}</span><span>{$t('game.pad.hapt')}</span><span>{$t('game.pad.light')}</span><span
						>{$t('game.pad.spk')}</span
					><span>{$t('game.pad.gyro')}</span><span>{$t('game.pad.touch')}</span>
				</div>
				<div style="height:1px;background:var(--band-line)"></div>
				<div class="note">
					<Ico name="info" style="flex:none;margin-top:2px" /><span
						><b style="color:var(--band-text)">{$t('game.coop')}</b> {$t('game.coopP')}</span
					>
				</div>
				<div class="note"><Ico name="warn" style="flex:none;margin-top:2px" /><span>{$t('game.macNote')}</span></div>
			</div>
		</div>
	</div>
</section>

<section class="sec" aria-labelledby="rd-h">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('rd.idx')}</span><h2 id="rd-h">{$t('rd.title')}</h2></div>
			<p>{$t('rd.p')}</p>
		</div>
		<div class="bento">
			<div class="tile s4 wide2">
				<span class="ico"><Ico name="tabs" size={20} /></span>
				<h3>{$t('rd.tabs')}</h3>
				<p>{$t('rd.tabsP')}</p>
				<div class="tabs" aria-hidden="true">
					<span class="on">{$t('rd.tab1')}</span><span>{$t('rd.tab2')}</span><span class="lift">{$t('rd.tab3')}</span>
				</div>
			</div>
			<div class="tile s2"><span class="ico"><Ico name="split" size={20} /></span><h3>{$t('rd.split')}</h3><p>{$t('rd.splitP')}</p></div>
			<div class="tile s2">
				<span class="ico"><Ico name="mons" size={20} /></span>
				<h3>{$t('rd.mon')}</h3>
				<p>{$t('rd.monP')}</p>
				<div class="mons" aria-hidden="true">
					<i style="width:70px;height:44px;border-color:var(--accent)"></i><i style="width:52px;height:36px"></i><i
						style="width:30px;height:46px"
					></i>
				</div>
			</div>
			<div class="tile s2"><span class="ico"><Ico name="folder" size={20} /></span><h3>{$t('rd.files')}</h3><p>{$t('rd.filesP')}</p></div>
			<div class="tile s2"><span class="ico"><Ico name="mic" size={20} /></span><h3>{$t('rd.voice')}</h3><p>{$t('rd.voiceP')}</p></div>
			<div class="tile s6" style="grid-column:1/-1;flex-direction:row;flex-wrap:wrap;align-items:center;gap:16px;min-height:0">
				<h3 style="flex:1 1 260px">{$t('rd.control')}</h3>
				<div class="mini" style="margin-top:0">
					<span class="chip"><Ico name="eye" size={14} />{$t('rd.watch')}</span>
					<span class="chip"><Ico name="hand" size={14} />{$t('rd.takeBack')}</span>
					<span class="chip"><Ico name="swap" size={14} />{$t('rd.switch')}</span>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="sec" id="security" aria-labelledby="s-h" style="background:var(--bg-tint)">
	<div class="wrap">
		<div class="sec2">
			<div style="display:flex;flex-direction:column;gap:28px">
				<div style="display:flex;flex-direction:column;gap:16px">
					<span class="idx">{$t('sec.idx')}</span>
					<h2 id="s-h" style="font-size:48px">{$t('sec.title')}</h2>
					<p style="font-size:18px;color:var(--text-muted)">{$t('sec.p')}</p>
				</div>
				<div class="checks">
					<div><span class="ck"><Ico name="lock" size={20} width={2} /></span><div><b>{$t('sec.pake')}</b><p>{$t('sec.pakeP')}</p></div></div>
					<div><span class="ck"><Ico name="check" size={20} width={2} /></span><div><b>{$t('sec.yes')}</b><p>{$t('sec.yesP')}</p></div></div>
					<div>
						<span class="ck"><Ico name="shield" size={20} width={2} /></span><div><b>{$t('sec.trusted')}</b><p>{$t('sec.trustedP')}</p></div>
					</div>
				</div>
				<a class="btn btn-g" href="/security" style="align-self:flex-start">{$t('nav.security')} →</a>
			</div>
			<div class="diag" role="img" aria-label={$t('sec.diagAria')}>
				<div class="path">
					<div class="dev"><span class="box"><Ico name="monitor" size={26} width={1.6} /></span><small>{$t('sec.you')}</small></div>
					<div class="line"><span class="tag chip acc"><Ico name="lock" size={12} width={2.2} />{$t('sec.direct')}</span></div>
					<div class="dev"><span class="box"><Ico name="monitor" size={26} width={1.6} /></span><small>{$t('sec.other')}</small></div>
				</div>
				<div style="display:grid;grid-template-columns:42px minmax(0,1fr) 42px;align-items:center">
					<span style="height:34px;border-left:2px dashed var(--border-strong);justify-self:center"></span>
					<span></span>
					<span style="height:34px;border-left:2px dashed var(--border-strong);justify-self:center"></span>
				</div>
				<div style="display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px;margin-top:-22px">
					<span class="line dash"></span>
					<span class="relay"><span class="box"><Ico name="server" size={16} />{$t('sec.relay')}</span></span>
					<span class="line dash"></span>
				</div>
				<p style="text-align:center;font-size:14px;color:var(--text-muted)">
					<b style="color:var(--text)">{$t('sec.fallback')}</b>
					{$t('sec.fallbackP')}
				</p>
			</div>
		</div>
	</div>
</section>

<section class="sec" id="selfhost" aria-labelledby="n-h">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('net.idx')}</span><h2 id="n-h">{$t('net.title')}</h2></div>
			<p>{$t('net.p')}</p>
		</div>
		<div class="net">
			<div class="grid4" style="grid-template-columns:repeat(2,minmax(0,1fr))">
				<div class="tile"><h3 style="font-size:17px">{$t('net.routers')}</h3><p>{$t('net.routersP')}</p></div>
				<div class="tile"><h3 style="font-size:17px">{$t('net.vpn')}</h3><p>{$t('net.vpnP')}</p></div>
				<div class="tile"><h3 style="font-size:17px">{$t('net.lan')}</h3><p>{$t('net.lanP')}</p></div>
				<div class="tile"><h3 style="font-size:17px">{$t('net.update')}</h3><p>{$t('net.updateP')}</p></div>
			</div>
			<div class="tile" style="gap:16px">
				<span class="idx">{$t('net.sh.idx')}</span>
				<h3 style="font-size:26px">{$t('net.sh.title')}</h3>
				<p>{$t('net.sh.p')}</p>
				<pre class="code" style="margin:0"><span class="c">{$t('net.sh.docker')}</span>
<span class="p">$</span> docker run -d --name pulsar-relay \
    --restart unless-stopped \
    -p 21116:21116/udp ghcr.io/pulsardesk/relay

<span class="c">{$t('net.sh.app')}</span>
<span class="p">$</span> pulsar --relay</pre>
				<a class="btn btn-g" href="/self-host" style="align-self:flex-start">{$t('net.sh.guide')}</a>
			</div>
		</div>
	</div>
</section>

<section class="sec" id="compare" aria-labelledby="c-h">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('cmp.idx')}</span><h2 id="c-h">{$t('cmp.title')}</h2></div>
			<p>{$t('cmp.p')}</p>
		</div>
		<CompareTable rows={HOME_ROWS} />
		<div style="display:flex;justify-content:flex-end;margin-top:16px"><a class="btn btn-g" href="/compare">{$t('cmp.full')}</a></div>
	</div>
</section>

<section class="sec" aria-labelledby="f-h">
	<div class="wrap">
		<div class="sec-h">
			<div style="display:flex;flex-direction:column;gap:16px"><span class="idx">{$t('faq.idx')}</span><h2 id="f-h">{$t('faq.title')}</h2></div>
			<p>{$t('faq.p')}</p>
		</div>
		<div class="faq">
			{#each FAQ as [q, a, open] (q)}
				<details {open}><summary>{$t(q)}<span class="pm" aria-hidden="true"></span></summary><p>{$t(a)}</p></details>
			{/each}
		</div>
		<a class="btn btn-g" href="/faq" style="margin-top:28px">{$t('faq.all')}</a>
	</div>
</section>

<section class="sec" id="download" aria-labelledby="d-h" style="border-bottom:0">
	<div class="wrap">
		<div class="dl">
			<svg
				viewBox="0 0 600 600"
				fill="none"
				aria-hidden="true"
				style="position:absolute;left:-220px;bottom:-300px;width:600px;pointer-events:none"
				><circle cx="300" cy="300" r="290" style="stroke:var(--accent)" opacity=".1" /><circle
					cx="300"
					cy="300"
					r="200"
					style="stroke:var(--accent)"
					opacity=".14"
				/><circle cx="300" cy="300" r="110" style="stroke:var(--cyan)" opacity=".2" /></svg
			>
			<div style="display:flex;flex-direction:column;gap:20px;position:relative">
				<span class="idx">{$t('dl.idx')}</span>
				{#if dl}
					<h2 id="d-h">{$t('dl.get', { os: osName })}</h2>
					<p style="color:var(--text-muted);font-size:17px">{$t('dl.detected', { os: osName })}</p>
					<div class="cta-row">
						<a class="btn btn-p btn-lg" href={dl.primary.href}>{$t('nav.download')} · {dl.primary.label} {dl.primary.sub}</a>
						{#if dl.alt}<a class="btn btn-g btn-lg" href={dl.alt.href}>{dl.alt.label}</a>{/if}
					</div>
				{:else}
					<h2 id="d-h">{$t('dl.page.title')}</h2>
					<p style="color:var(--text-muted);font-size:17px">{$t('dl.ios.sub')}</p>
					<div class="cta-row"><a class="btn btn-p btn-lg" href="/download">{$t('dl.every')}</a></div>
				{/if}
				{#if data.latest.desktop.version}
					<span class="mono" style="font-size:13px;color:var(--text-faint)">{$t('dl.version', { v: data.latest.desktop.version })}</span>
				{/if}
				<p style="font-size:14px;color:var(--text-faint);max-width:460px">{$t('dl.unsigned')}</p>
			</div>
			<div class="dl-side">
				{#if data.os !== 'windows'}<a class="dl-row" href="/download#windows">Windows<small>x64 · ARM64</small></a>{/if}
				{#if data.os !== 'macos'}<a class="dl-row" href="/download#macos">macOS<small>Apple Silicon · Intel</small></a>{/if}
				{#if data.os !== 'linux'}<a class="dl-row" href="/download#linux">Linux<small>.AppImage .deb .rpm</small></a>{/if}
				{#if data.os !== 'android'}<a class="dl-row" href="/download#android">Android<small>{$t('plat.android.b')} · {$t('plat.android.s')}</small></a>{/if}
				<a class="dl-row" href="/download#ps5">PS5<small>{$t('plat.ps5.s')}</small></a>
				<a href="/download" style="font-size:14px;color:var(--accent-ink);font-weight:600;margin-top:6px">{$t('dl.every')} →</a>
			</div>
		</div>
	</div>
</section>
