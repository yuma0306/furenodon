<script lang="ts">
	import type { Snippet } from 'svelte';
	import CheckIcon from '#lib/components/Icon/CheckIcon.svelte';

	let {
		checked = $bindable(false),
		isAbsolute = false,
		ariaLabel,
		onchange,
		children
	}: {
		checked?: boolean;
		isAbsolute?: boolean;
		ariaLabel?: string;
		onchange?: (checked: boolean) => void;
		children?: Snippet;
	} = $props();
</script>

<label class="label" data-is-absolute={isAbsolute}>
	<input
		type="checkbox"
		class="input"
		bind:checked
		aria-label={ariaLabel}
		onchange={(event) => onchange?.(event.currentTarget.checked)}
	/>
	<span class="box" aria-hidden="true">
		{#if checked}
			<CheckIcon />
		{/if}
	</span>
	{@render children?.()}
</label>

<style>
	.label {
		align-items: center;
		cursor: pointer;
		display: inline-flex;
		gap: calc(var(--spacing-1) * 1px);
		position: relative;
	}

	.box {
		background: var(--color-white);
		block-size: calc(var(--spacing-3) * 1px);
		border: 1px solid var(--color-gray);
		flex-shrink: 0;
		inline-size: calc(var(--spacing-3) * 1px);
		position: relative;
	}

	.label[data-is-absolute='true'] {
		block-size: calc(var(--spacing-3) * 1px);
		display: block;
		inline-size: calc(var(--spacing-3) * 1px);
		left: 0;
		position: absolute;
		top: 0;
	}

	.label[data-is-absolute='true'] .box {
		border-left: none;
		border-top: none;
		inset: 0;
		position: absolute;
	}

	.input {
		appearance: none;
		inset: 0;
		opacity: 0;
		position: absolute;
		z-index: var(--z-local);
	}

	.label:has(.input:checked) .box {
		background: var(--color-secondary);
		border-color: var(--color-secondary);
	}

	@media (max-width: 639px) {
		.label {
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
		.box,
		.label[data-is-absolute='true'] {
			block-size: calc(var(--calc-sp) * var(--spacing-3));
			inline-size: calc(var(--calc-sp) * var(--spacing-3));
		}
	}
</style>
