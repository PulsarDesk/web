<script lang="ts">
	import { APPS, APP_NAMES, AS_OF, ROWS, type RowKey } from '#lib/compare.js';
	import { lang, t } from '#lib/i18n/index.js';

	let { rows = null }: { rows?: RowKey[] | null } = $props();

	const shown = $derived(rows ? ROWS.filter((r) => rows.includes(r.key)) : ROWS);
	const asOf = $derived(
		new Date(`${AS_OF}-01T00:00:00Z`).toLocaleDateString($lang, { month: 'long', year: 'numeric', timeZone: 'UTC' })
	);
</script>

<div class="tbl" role="region" aria-label={$t('cmp.title')} tabindex="-1">
	<table>
		<thead>
			<tr>
				<th scope="col">{$t('cmp.feature')}</th>
				<th scope="col" class="us">Pulsar</th>
				{#each APPS as a (a)}<th scope="col">{APP_NAMES[a]}</th>{/each}
			</tr>
		</thead>
		<tbody>
			{#each shown as r (r.key)}
				<tr>
					<th scope="row">{$t(r.label)}</th>
					<td class="us">{$t(r.us)}</td>
					{#each APPS as a (a)}
						{@const c = r.cells[a]}
						<td lang="en">
							{#if c.better}
								<span class="cell-better"
									><span class="dot" aria-hidden="true"></span><a class="src" href={c.src} rel="noopener nofollow external"
										>{c.text}</a
									><span class="sr-only"> ({$t('cmp.better')})</span></span
								>
							{:else}
								<a class="src" href={c.src} rel="noopener nofollow external">{c.text}</a>
							{/if}
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>
<div class="toc" style="margin-top:12px">
	<span class="chip acc mono">{$t('cmp.asOf', { date: asOf })}</span>
	<span class="chip"><span class="dot" style="color:var(--ok)"></span>{$t('cmp.better')}</span>
</div>
