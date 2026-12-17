<script lang="ts">
	import type { Snippet } from 'svelte';

	let { href, children }: { href: string; children: Snippet } = $props();
</script>

<a class="link" {href}>{@render children()}</a>

<style>
	.link {
		display: block;
		text-decoration: underline;
		transition: opacity var(--transition);
		width: fit-content;
	}

	@media (min-width: 640px) {
		.link {
			font-size: calc(var(--font-size-2) * 1px);
		}
	}

	@media (max-width: 639px) {
		.link {
			font-size: calc(var(--calc-sp) * var(--font-size-2));
		}
	}
</style>
