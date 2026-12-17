<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		borderColor = 'gray',
		hasBorderLeft = false,
		variant = 'div',
		hasRelative = false,
		children
	}: {
		borderColor?: 'gray' | 'success' | 'warning' | 'primary';
		hasBorderLeft?: boolean;
		variant?: 'li' | 'div';
		hasRelative?: boolean;
		children: Snippet;
	} = $props();
</script>

<svelte:element
	this={variant}
	class="card"
	data-has-border-left={hasBorderLeft}
	data-border-color={borderColor}
	data-has-relative={hasRelative}
>
	{@render children()}
</svelte:element>

<style>
	.card {
		border-style: solid;
		border-width: 1px;
		overflow: hidden;
		&[data-border-color='gray'] {
			border-color: var(--color-gray);
		}
		&[data-border-color='success'] {
			border-color: var(--color-success);
		}
		&[data-border-color='warning'] {
			border-color: var(--color-warning);
		}
		&[data-border-color='primary'] {
			border-color: var(--color-primary);
		}
		&[data-has-relative='true'] {
			position: relative;
		}
	}
	@media (min-width: 640px) {
		.card {
			border-radius: calc(var(--border-radius) * 1px);
			padding: calc(var(--spacing-3) * 1px);
			&[data-has-border-left='true'] {
				border-left-width: calc(var(--spacing-1) * 1px);
			}
		}
	}
	@media (max-width: 639px) {
		.card {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			padding: calc(var(--spacing-3) * var(--calc-sp));
			&[data-has-border-left='true'] {
				border-left-width: calc(var(--calc-sp) * var(--spacing-1));
			}
		}
	}
</style>
