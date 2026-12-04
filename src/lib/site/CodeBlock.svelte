<script lang="ts">
	import { t } from '#lib/i18n/index.js';

	let { code, label = 'shell' }: { code: string; label?: string } = $props();
	let copied = $state(false);

	async function copy(): Promise<void> {
		try {
			await navigator.clipboard.writeText(code);
			copied = true;
			setTimeout(() => (copied = false), 1600);
		} catch {
			/* clipboard blocked */
		}
	}
</script>

<div class="pre">
	<div class="pre-h">
		<span>{label}</span><button type="button" onclick={copy} aria-live="polite">{copied ? $t('common.copied') : $t('common.copy')}</button>
	</div>
	<pre>{code}</pre>
</div>
