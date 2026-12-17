<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="inner">{@render children()}</div>

<style>
	.inner {
		margin-inline: auto;
		width: 100%;
	}
	@media (min-width: 640px) {
		.inner {
			max-width: 1200px;
		}
	}
</style>
