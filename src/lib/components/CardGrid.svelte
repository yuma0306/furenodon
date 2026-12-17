<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="root">{@render children()}</div>

<style>
	.root {
		display: grid;
		@media (min-width: 1024px) {
			grid-template-columns: repeat(2, 1fr);
		}
		@media (min-width: 640px) {
			gap: calc(var(--spacing-2) * 1px);
		}
		@media (max-width: 639px) {
			gap: calc(var(--calc-sp) * var(--spacing-2));
		}
	}
</style>
