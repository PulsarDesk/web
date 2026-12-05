<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '#lib/site/Seo.svelte';
	import Ico from '#lib/site/Ico.svelte';
	import { lang, t } from '#lib/i18n/index.js';
	import { bytes, chart, dayClass, mbps, unwrap, uptimePct, type StatusData } from '#lib/status.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// svelte-ignore state_referenced_locally
	let status = $state<StatusData | null>(data.status);
	let apiLatency = $state<number | null>(null);
	let failed = $state(false);
	let fetchedAt = $state<number>(Date.now());

	async function poll(): Promise<void> {
		const t0 = performance.now();
		try {
			const res = await fetch(`${data.apiBase}/status`, { cache: 'no-store' });
			const s = res.ok ? unwrap(await res.json()) : null;
			apiLatency = Math.round(performance.now() - t0);
			if (s) {
				status = s;
				failed = false;
			} else failed = true;
		} catch {
			failed = true;
		}
		fetchedAt = Date.now();
	}

	onMount(() => {
		poll();
		const id = setInterval(() => {
			if (document.visibilityState === 'visible') poll();
		}, 5000);
		return () => clearInterval(id);
	});

	const apiUp = $derived(!!status && !failed);
	const relay = $derived(status?.relay ?? null);
	const relayUp = $derived(apiUp && !!relay?.online);
	const phase = $derived(!status && !failed ? 'unknown' : !apiUp ? 'api' : !relay?.configured ? 'unknown' : relayUp ? 'ok' : 'relay');
	const g = $derived(relay ? chart(relay.bandwidth, status!.updatedAt) : null);
	const lastBw = $derived(relay?.bandwidth.at(-1) ?? null);
	const time = $derived(new Date(fetchedAt).toLocaleTimeString($lang, { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
	const today = $derived(bytes(relay?.relayedToday ?? 0));
	const month = $derived(bytes(relay?.relayedThisMonth ?? 0));
	const monthName = $derived(new Date().toLocaleDateString($lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }));
	const upFor = $derived.by(() => {
		const s = relay?.uptimeSeconds ?? null;
		if (s === null || !relayUp) return null;
		if (s >= 86400) return [String(Math.floor(s / 86400)), $t('st.days')];
		if (s >= 3600) return [String(Math.floor(s / 3600)), $t('st.hours')];
		return [String(Math.floor(s / 60)), $t('st.minutes')];
	});
	const num = (v: number | undefined | null) => (typeof v === 'number' ? v.toLocaleString($lang) : '—');
	const cap = $derived.by(() => {
		const k = relay?.sessionCapKbps ?? 0;
		if (!k) return null;
		const rate = k >= 1000 ? `${k % 1000 === 0 ? k / 1000 : fmt1(k / 1000)} Mbit/s` : `${k} kbit/s`;
		const b = relay?.sessionCapBytes ?? 0;
		return b ? $t('st.capBoth', { rate, data: bytes(b).join(' ') }) : $t('st.capRate', { rate });
	});
	const fmt1 = (v: number) => (v >= 100 ? Math.round(v).toString() : v.toFixed(1));

	const svcs = $derived([
		{
			name: $t('st.relay'),
			up: relayUp,
			known: apiUp && !!relay?.configured,
			lat: relay?.latencyMs ?? null,
			pct: uptimePct(relay?.days ?? []),
			ver: relay?.version ? `v${relay.version.replace(/^v/, '')}` : '—',
			days: relay?.days ?? []
		},
		{
			name: $t('st.api'),
			up: apiUp,
			known: !!status || failed,
			lat: apiLatency,
			pct: uptimePct(status?.api.days ?? []),
			ver: status?.api.version ? status.api.version.slice(0, 12) : '—',
			days: status?.api.days ?? []
		}
	]);
</script>

<Seo title={$t('meta.status.title')} description={$t('meta.status.desc')} path="/status" />

<section class="phero" style="padding-bottom:40px;border-bottom:0">
	<div class="wrap">
		<nav class="crumbs" aria-label="Breadcrumb"><a href="/">{$t('nav.home')}</a>/<span>{$t('st.title')}</span></nav>
		<h1>{$t('st.title')}</h1>
		<div class="stat-top" aria-live="polite">
			<span class="big-ok" data-testid="status-state" data-state={phase}
				><span class="pulse" class:down={phase === 'relay' || phase === 'api'} class:unk={phase === 'unknown'} aria-hidden="true"></span>{phase === 'ok'
					? $t('st.allOk')
					: phase === 'relay'
						? $t('st.relayDown')
						: phase === 'api'
							? $t('st.apiDown')
							: $t('st.unknown')}</span
			>
			<span class="mono" style="font-size:13px;color:var(--text-faint)">{$t('st.updated', { time })}</span>
		</div>
		<div class="calm">
			<Ico name="shield" style="flex:none;color:var(--accent-ink)" /><span
				>{$t('st.calm')} <a class="lnk" href="/privacy">{$t('st.privacyLink')}</a></span
			>
		</div>
	</div>
</section>

<div class="wrap" style="display:flex;flex-direction:column;gap:20px;padding-bottom:96px">
	<div class="svc">
		{#each svcs as s (s.name)}
			<section class="panel" aria-label={s.name}>
				<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
					<h3>{s.name}</h3>
					{#if !s.known}<span class="chip"><span class="dot"></span>{$t('st.unknownChip')}</span>
					{:else if s.up}<span class="chip ok"><span class="dot"></span>{$t('st.online')}</span>
					{:else}<span class="chip bad"><span class="dot"></span>{$t('st.offline')}</span>{/if}
				</div>
				<div style="display:flex;gap:28px;flex-wrap:wrap">
					<div>
						<div class="eyebrow" style="font-size:11px">{$t('st.latency')}</div>
						<div style="font:600 22px/1.2 var(--f-d)">{s.lat ?? '—'}<small style="font:500 13px var(--f-s);color:var(--text-muted)"> ms</small></div>
					</div>
					<div>
						<div class="eyebrow" style="font-size:11px">{$t('st.uptime90')}</div>
						<div style="font:600 22px/1.2 var(--f-d)">{s.pct ?? '—'}<small style="font:500 13px var(--f-s);color:var(--text-muted)"> %</small></div>
					</div>
					<div>
						<div class="eyebrow" style="font-size:11px">{$t('st.version')}</div>
						<div class="mono" style="font-size:17px;font-weight:500;line-height:1.6">{s.ver}</div>
					</div>
				</div>
				<div class="bars" role="img" aria-label={$t('st.uptimeAria', { name: s.name })}>
					{#each Array.from({ length: 90 }, (_, i) => s.days[s.days.length - 90 + i] ?? null) as d, i (i)}
						<i class={dayClass(d?.uptime ?? null)} title={d ? `${d.date}${d.uptime !== null ? ` · ${(d.uptime * 100).toFixed(2)} %` : ''}` : ''}></i>
					{/each}
				</div>
				<div style="display:flex;justify-content:space-between;font:500 12px/1 var(--f-m);color:var(--text-faint)">
					<span>{$t('st.daysAgo')}</span><span>{$t('st.today')}</span>
				</div>
			</section>
		{/each}
	</div>
	<p style="font-size:13px;color:var(--text-faint);margin-top:-8px" class="mono">{$t('st.latencyNote')}</p>

	<section class="panel" aria-labelledby="bw-h">
		<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
			<h3 id="bw-h">{$t('st.bw')}</h3>
			<div class="legend">
				<span><i class="sw" style="background:var(--accent)"></i>{$t('st.in')}</span><span
					><i class="sw" style="background:repeating-linear-gradient(90deg,var(--cyan) 0 5px,transparent 5px 8px)"></i>{$t('st.out')}</span
				><span class="mono" style="color:var(--text-faint)">{$t('st.last15')}</span>
			</div>
		</div>
		<div style="display:flex;gap:28px;flex-wrap:wrap">
			<div>
				<div class="eyebrow" style="font-size:11px">{$t('st.inNow')}</div>
				<div style="font:600 30px/1.1 var(--f-d);color:var(--accent-ink)" data-testid="bw-in">
					{lastBw && relayUp ? fmt1(mbps(lastBw.in)) : '—'}<small style="font:500 14px var(--f-s);color:var(--text-muted)"> Mb/s</small>
				</div>
			</div>
			<div>
				<div class="eyebrow" style="font-size:11px">{$t('st.outNow')}</div>
				<div style="font:600 30px/1.1 var(--f-d);color:var(--cyan-ink)">
					{lastBw && relayUp ? fmt1(mbps(lastBw.out)) : '—'}<small style="font:500 14px var(--f-s);color:var(--text-muted)"> Mb/s</small>
				</div>
			</div>
		</div>
		<div style="overflow-x:auto">
			<svg viewBox="-54 -10 1064 260" style="width:100%;min-width:560px;height:auto;display:block" role="img" aria-label={$t('st.bwAria')}>
				<g style="stroke:var(--border)" stroke-width="1">
					{#each [0, 55, 110, 165] as yy (yy)}<line x1="0" y1={yy} x2="1000" y2={yy} />{/each}
					<line x1="0" y1="220" x2="1000" y2="220" style="stroke:var(--border-strong)" />
				</g>
				{#if g}
					<g style="fill:var(--text-faint);font:500 12px var(--f-m)" text-anchor="end">
						{#each g.ticks as v, i (i)}<text x="-10" y={i * 55 + 4}>{v}</text>{/each}
					</g>
				{/if}
				<g style="fill:var(--text-faint);font:500 12px var(--f-m)"
					><text x="0" y="246">−15 min</text><text x="500" y="246" text-anchor="middle">−7 min</text><text x="1000" y="246" text-anchor="end"
						>{$t('st.now')}</text
					></g
				>
				{#if g && relay && relay.bandwidth.length > 1}
					<polyline fill="none" style="stroke:var(--cyan)" stroke-width="2.5" stroke-dasharray="7 5" stroke-linejoin="round" points={g.outLine} />
					<polyline fill="none" style="stroke:var(--accent)" stroke-width="2.5" stroke-linejoin="round" points={g.inLine} />
					{#if g.lastIn && g.lastOut}
						<circle cx={g.lastIn.x} cy={g.lastIn.y} r="5" style="fill:var(--accent)" /><circle cx={g.lastOut.x} cy={g.lastOut.y} r="5" style="fill:var(--cyan)" />
					{/if}
				{:else}
					<text x="500" y="115" text-anchor="middle" style="fill:var(--text-faint);font:500 14px var(--f-s)">{$t('st.noData')}</text>
				{/if}
			</svg>
		</div>
		<span class="mono" style="font-size:12px;color:var(--text-faint)">{$t('st.bwNote')}</span>
	</section>

	<div class="metrics">
		<div class="metric">
			<span class="k">{$t('st.sessions')}</span><span class="v" data-testid="sessions">{relayUp ? (relay?.relayedSessions ?? 0) : '—'}</span><span
				style="font-size:13.5px;color:var(--text-muted)">{$t('st.sessionsP')}</span
			>
		</div>
		<div class="metric">
			<span class="k">{$t('st.todayData')}</span><span class="v">{today[0]}<small>{today[1]}</small></span><span style="font-size:13.5px;color:var(--text-muted)"
				>{$t('st.todayP')}</span
			>
		</div>
		<div class="metric">
			<span class="k">{$t('st.month')}</span><span class="v">{month[0]}<small>{month[1]}</small></span><span style="font-size:13.5px;color:var(--text-muted)"
				>{monthName}</span
			>
		</div>
		<div class="metric">
			<span class="k">{$t('st.upFor')}</span><span class="v">{upFor ? upFor[0] : '—'}{#if upFor}<small>{upFor[1]}</small>{/if}</span><span
				style="font-size:13.5px;color:var(--text-muted)">{$t('st.upForP')}</span
			>
		</div>
	</div>

	<div class="metrics" data-testid="usage">
		<div class="metric">
			<span class="k">{$t('st.devToday')}</span><span class="v">{num(relay?.uniqueDevicesToday)}</span><span style="font-size:13.5px;color:var(--text-muted)"
				>{$t('st.devP')}</span
			>
		</div>
		<div class="metric">
			<span class="k">{$t('st.devMonth')}</span><span class="v">{num(relay?.uniqueDevicesThisMonth)}</span><span style="font-size:13.5px;color:var(--text-muted)"
				>{monthName}</span
			>
		</div>
		<div class="metric">
			<span class="k">{$t('st.connToday')}</span><span class="v">{num(relay?.connectionsToday)}</span><span style="font-size:13.5px;color:var(--text-muted)"
				>{$t('st.connP')}</span
			>
		</div>
		<div class="metric">
			<span class="k">{$t('st.connMonth')}</span><span class="v">{num(relay?.connectionsThisMonth)}</span><span style="font-size:13.5px;color:var(--text-muted)"
				>{monthName}</span
			>
		</div>
	</div>

	{#if cap}
		<div class="calm" data-testid="relay-cap">
			<Ico name="info" style="flex:none;color:var(--accent-ink)" /><span>{cap} {$t('st.capWhy')}</span>
		</div>
	{/if}

	<p style="font-size:14.5px;color:var(--text-muted);max-width:760px">
		{$t('st.footP')} <a class="lnk" href="/self-host">{$t('st.runOwn')}</a>
	</p>
</div>
