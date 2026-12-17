<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		gap,
		variant = 'div',
		alignItems,
		justifyContent,
		children
	}: {
		gap: 1 | 2 | 3 | 4 | 5;
		variant?: 'div' | 'dt' | 'dd';
		alignItems: 'center' | 'stretch' | 'start' | 'end';
		justifyContent: 'center' | 'start' | 'end' | 'between';
		children: Snippet;
	} = $props();
</script>

<svelte:element
	this={variant}
	class="column"
	data-gap={gap}
	data-align-items={alignItems}
	data-justify-content={justifyContent}
>
	{@render children()}
</svelte:element>

<style>
	.column {
		display: flex;
		&[data-align-items='center'] {
			align-items: center;
		}
		&[data-align-items='stretch'] {
			align-items: stretch;
		}
		&[data-align-items='start'] {
			align-items: flex-start;
		}
		&[data-align-items='end'] {
			align-items: flex-end;
		}
		&[data-justify-content='center'] {
			justify-content: center;
		}
		&[data-justify-content='start'] {
			justify-content: flex-start;
		}
		&[data-justify-content='end'] {
			justify-content: flex-end;
		}
		&[data-justify-content='between'] {
			justify-content: space-between;
		}
	}

	@media (min-width: 640px) {
		.column {
			&[data-gap='1'] {
				gap: calc(var(--spacing-1) * 1px);
			}
			&[data-gap='2'] {
				gap: calc(var(--spacing-2) * 1px);
			}
			&[data-gap='3'] {
				gap: calc(var(--spacing-3) * 1px);
			}
			&[data-gap='4'] {
				gap: calc(var(--spacing-4) * 1px);
			}
			&[data-gap='5'] {
				gap: calc(var(--spacing-5) * 1px);
			}
		}
	}

	@media (max-width: 639px) {
		.column {
			&[data-gap='1'] {
				gap: calc(var(--calc-sp) * var(--spacing-1));
			}
			&[data-gap='2'] {
				gap: calc(var(--calc-sp) * var(--spacing-2));
			}
			&[data-gap='3'] {
				gap: calc(var(--calc-sp) * var(--spacing-3));
			}
			&[data-gap='4'] {
				gap: calc(var(--calc-sp) * var(--spacing-4));
			}
			&[data-gap='5'] {
				gap: calc(var(--calc-sp) * var(--spacing-5));
			}
		}
	}
</style>
