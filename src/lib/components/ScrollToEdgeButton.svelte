<script lang="ts">
	import ChevronDownIcon from '#lib/components/Icon/ChevronDownIcon.svelte';
	import ChevronUpIcon from '#lib/components/Icon/ChevronUpIcon.svelte';

	let { direction }: { direction: 'top' | 'bottom' } = $props();

	function handleClick() {
		window.scrollTo({
			top: direction === 'top' ? 0 : document.documentElement.scrollHeight,
			behavior: 'smooth'
		});
	}

	const label = $derived(direction === 'top' ? '一番上へ' : '一番下へ');
</script>

<button type="button" class="scrollToEdge" onclick={handleClick} aria-label={label} title={label}>
	{#if direction === 'top'}
		<ChevronUpIcon />
	{:else}
		<ChevronDownIcon />
	{/if}
</button>

<style>
	.scrollToEdge {
		align-items: center;
		background: var(--color-primary-10);
		border: 1px solid var(--color-primary);
		color: var(--color-primary);
		cursor: pointer;
		display: inline-flex;
		justify-content: center;
		transition: opacity var(--transition);
	}

	@media (min-width: 640px) {
		.scrollToEdge {
			border-radius: calc(var(--border-radius) * 1px);
			padding: calc(var(--spacing-1) * 1px);
		}
	}
	@media (max-width: 639px) {
		.scrollToEdge {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			padding: calc(var(--calc-sp) * var(--spacing-1));
		}
	}
</style>
