<script lang="ts">
	import type { Snippet } from 'svelte';
	import Ico from './Ico.svelte';

	let { kind = '', title, children }: { kind?: '' | 'note' | 'warn' | 'exp'; title: string; children?: Snippet } = $props();
</script>

<div class="callout {kind}" role="note">
	<span class="ci"><Ico name={kind === 'warn' ? 'warn' : 'info'} /></span>
	<span><b>{title}</b>{@render children?.()}</span>
</div>
