<script lang="ts">
	import ClosedEyeIcon from '#lib/components/Icon/ClosedEyeIcon.svelte';
	import OpenEyeIcon from '#lib/components/Icon/OpenEyeIcon.svelte';

	let {
		label,
		expanded,
		showLabel = true,
		onclick
	}: {
		label: string;
		expanded: boolean;
		showLabel?: boolean;
		onclick: () => void;
	} = $props();
</script>

<button type="button" class="toggleReveal" {onclick} aria-label={label} title={label}>
	{#if showLabel}
		<span class="label">{label}</span>
	{/if}
	{#if expanded}
		<ClosedEyeIcon />
	{:else}
		<OpenEyeIcon />
	{/if}
</button>

<style>
	.toggleReveal {
		align-items: center;
		background: var(--color-primary-10);
		border: 1px solid var(--color-primary);
		color: var(--color-primary);
		cursor: pointer;
		display: inline-flex;
		font-weight: 700;
		gap: calc(var(--spacing-1) * 1px);
		justify-content: center;
		transition: opacity var(--transition);
	}
	.label {
		line-height: 1;
	}

	@media (min-width: 640px) {
		.toggleReveal {
			border-radius: calc(var(--border-radius) * 1px);
			padding: calc(var(--spacing-1) * 1px);
		}
	}
	@media (max-width: 639px) {
		.toggleReveal {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			gap: calc(var(--calc-sp) * var(--spacing-1));
			padding: calc(var(--calc-sp) * var(--spacing-1));
		}
	}
</style>
