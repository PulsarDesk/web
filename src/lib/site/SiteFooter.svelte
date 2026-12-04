<script lang="ts">
	import Mark from './Mark.svelte';
	import { GH_DESKTOP, GH_DISCUSSIONS, GH_ISSUES, GH_ORG } from './links';
	import { lang, t } from '#lib/i18n/index.js';
</script>

<footer class="ftr">
	<div class="wrap">
		<div class="fgrid">
			<div style="display:flex;flex-direction:column;gap:14px">
				<span class="brand"><Mark size={26} />Pulsar</span>
				<p style="color:var(--text-muted);font-size:15px;max-width:300px">{$t('foot.about')}</p>
			</div>
			<div>
				<h4>{$t('foot.product')}</h4>
				<ul>
					<li><a href="/features">{$t('nav.features')}</a></li>
					<li><a href="/security">{$t('nav.security')}</a></li>
					<li><a href="/compare">{$t('nav.compare')}</a></li>
					<li><a href="/download">{$t('nav.download')}</a></li>
					<li><a href="/changelog">{$t('foot.changelog')}</a></li>
					<li><a href="/status">{$t('foot.status')}</a></li>
				</ul>
			</div>
			<div>
				<h4>{$t('foot.docs')}</h4>
				<ul>
					<li><a href="/docs/{$lang}">{$t('foot.gettingStarted')}</a></li>
					<li><a href="/self-host">{$t('foot.selfhost')}</a></li>
					<li><a href="/faq">{$t('foot.faq')}</a></li>
				</ul>
			</div>
			<div>
				<h4>{$t('foot.community')}</h4>
				<ul>
					<li><a href={GH_ISSUES}>{$t('foot.issues')}</a></li>
					<li><a href={GH_DISCUSSIONS}>{$t('foot.discussions')}</a></li>
					<li style="color:var(--text-faint)">
						{$t('foot.donate')} <span class="chip" style="font-size:11px;padding:3px 7px">{$t('foot.soon')}</span>
					</li>
				</ul>
			</div>
			<div>
				<h4>{$t('foot.project')}</h4>
				<ul>
					<li><a href="/privacy">{$t('foot.privacy')}</a></li>
					<li><a href={GH_ORG}>{$t('foot.source')}</a></li>
					<li><a href="{GH_DESKTOP}/blob/main/LICENSE">{$t('foot.license')}</a></li>
				</ul>
			</div>
		</div>
		<div class="fbase">
			<span>{$t('foot.base')}</span>
			<span lang="tr">Bir <span class="otk" lang="otk">𐱅𐰇𐰼𐰛</span> ürünüdür.</span>
		</div>
	</div>
</footer>
