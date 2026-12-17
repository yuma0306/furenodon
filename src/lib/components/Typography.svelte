<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		size,
		variant = 'p',
		color = 'dark',
		weight = 'normal',
		align = 'left',
		children
	}: {
		size: 1 | 2 | 3 | 4 | 5 | 6;
		variant?: 'h1' | 'h2' | 'p' | 'span';
		color?: 'primary' | 'secondary' | 'dark' | 'white' | 'gray';
		weight?: 'normal' | 'bold';
		align?: 'left' | 'center' | 'right';
		children: Snippet;
	} = $props();
</script>

<svelte:element
	this={variant}
	class="typography"
	data-size={size}
	data-color={color}
	data-weight={weight}
	data-align={align}
>
	{@render children()}
</svelte:element>

<style>
	.typography {
		&[data-color='primary'] {
			color: var(--color-primary);
		}
		&[data-color='secondary'] {
			color: var(--color-secondary);
		}
		&[data-color='dark'] {
			color: var(--color-dark);
		}
		&[data-color='white'] {
			color: var(--color-white);
		}
		&[data-color='gray'] {
			color: var(--color-gray);
		}
		&[data-weight='normal'] {
			font-weight: 400;
		}
		&[data-weight='bold'] {
			font-weight: 700;
		}
		&[data-align='left'] {
			text-align: left;
		}
		&[data-align='center'] {
			text-align: center;
		}
		&[data-align='right'] {
			text-align: right;
		}
	}

	@media (min-width: 640px) {
		.typography {
			&[data-size='1'] {
				font-size: calc(var(--font-size-1) * 1px);
			}
			&[data-size='2'] {
				font-size: calc(var(--font-size-2) * 1px);
			}
			&[data-size='3'] {
				font-size: calc(var(--font-size-3) * 1px);
			}
			&[data-size='4'] {
				font-size: calc(var(--font-size-4) * 1px);
			}
			&[data-size='5'] {
				font-size: calc(var(--font-size-5) * 1px);
			}
			&[data-size='6'] {
				font-size: calc(var(--font-size-6) * 1px);
			}
		}
	}

	@media (max-width: 639px) {
		.typography {
			&[data-size='1'] {
				font-size: calc(var(--calc-sp) * var(--font-size-1));
			}
			&[data-size='2'] {
				font-size: calc(var(--calc-sp) * var(--font-size-2));
			}
			&[data-size='3'] {
				font-size: calc(var(--calc-sp) * var(--font-size-3));
			}
			&[data-size='4'] {
				font-size: calc(var(--calc-sp) * var(--font-size-4));
			}
			&[data-size='5'] {
				font-size: calc(var(--calc-sp) * var(--font-size-5));
			}
			&[data-size='6'] {
				font-size: calc(var(--calc-sp) * var(--font-size-6));
			}
		}
	}
</style>
