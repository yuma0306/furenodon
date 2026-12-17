<script lang="ts">
	import type { Snippet } from 'svelte';

	let { hidden, children }: { hidden: boolean; children: Snippet } = $props();
</script>

<span class="wrapper" data-hidden={hidden}>
	{@render children()}
	{#if hidden}
		<span class="mask" aria-hidden="true"></span>
	{/if}
</span>

<style>
	.wrapper {
		display: inline-grid;
		position: relative;
	}
	.wrapper > :global(:not(.mask)) {
		grid-area: 1 / 1;
	}
	.mask {
		background-color: var(--color-gray);
		grid-area: 1 / 1;
		min-height: 100%;
		min-width: 100%;
		z-index: var(--z-local);
	}
</style>
