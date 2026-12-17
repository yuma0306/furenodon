<script lang="ts">
	import type { Snippet } from 'svelte';

	let { symbol = 'disc', children }: { symbol?: 'disc' | 'none'; children: Snippet } = $props();
</script>

<li class="item" data-symbol={symbol}>{@render children()}</li>

<style>
	.item {
		&[data-symbol='disc'] {
			list-style-type: disc;
		}
		&[data-symbol='none'] {
			list-style-type: none;
		}
	}
	@media (min-width: 640px) {
		.item[data-symbol='disc'] {
			margin-left: calc(var(--spacing-3) * 1px);
		}
	}
	@media (max-width: 639px) {
		.item[data-symbol='disc'] {
			margin-left: calc(var(--calc-sp) * var(--spacing-3));
		}
	}
</style>
