<script lang="ts">
	import Typography from '#lib/components/Typography.svelte';
	import { diffText } from '#lib/functions/diffText';

	let {
		input,
		expected,
		particle = '',
		lang = 'th'
	}: {
		input: string;
		expected: string;
		particle?: string;
		lang?: string;
	} = $props();

	const parts = $derived(diffText(input, expected));
</script>

<div class="root">
	<Typography size={1} variant="p" color="dark" weight="bold" align="left">比較</Typography>
	<p class="diff" {lang}>
		{#each parts as part, index (index)}
			<span data-type={part.type}>{part.text}</span>
		{/each}
		{#if particle}
			<span>{particle}</span>
		{/if}
	</p>
</div>

<style>
	.root {
		background: var(--color-gray-10);
		border: 1px solid var(--color-gray);
		display: grid;
		width: 100%;
	}

	.diff {
		color: var(--color-primary);
		font-weight: 700;
		overflow-wrap: break-word;
	}

	.diff [data-type='delete'] {
		background: var(--color-error-5);
		color: var(--color-error);
	}

	.diff [data-type='insert'] {
		background: var(--color-success-5);
		color: var(--color-success-black);
	}

	@media (min-width: 640px) {
		.root {
			border-radius: calc(var(--border-radius) * 1px);
			gap: calc(var(--spacing-1) * 1px);
			padding: calc(var(--spacing-2) * 1px);
		}
		.diff {
			font-size: calc(var(--font-size-3) * 1px);
		}
	}
	@media (max-width: 639px) {
		.root {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			gap: calc(var(--calc-sp) * var(--spacing-1));
			padding: calc(var(--calc-sp) * var(--spacing-2));
		}
		.diff {
			font-size: calc(var(--calc-sp) * var(--font-size-3));
		}
	}
</style>
