<script lang="ts">
	import { paths } from '#lib/constants/paths';

	type CrumbItem = {
		text: string;
		href: string;
	};

	let { items }: { items: CrumbItem[] } = $props();

	const homeCrumb: CrumbItem = { text: 'ホーム', href: paths.home };
	const allItems = $derived([homeCrumb, ...items]);
</script>

{#if allItems.length > 1}
	<ul class="crumbs">
		{#each allItems as item, index (`${item.href}-${index}`)}
			<li class="item">
				{#if index === allItems.length - 1}
					<span class="textCurrent">{item.text}</span>
				{:else}
					<a class="link" href={item.href}>{item.text}</a>
				{/if}
			</li>
		{/each}
	</ul>
{/if}

<style>
	.crumbs {
		align-items: end;
		display: flex;
		margin-inline: auto;
		overflow-x: auto;
		white-space: nowrap;
	}

	.item {
		position: relative;
		&:not(:last-of-type)::after {
			content: '';
			position: absolute;
			rotate: 45deg;
			top: 50%;
			translate: 50% -50%;
		}
	}

	.link {
		color: var(--color-primary);
		text-decoration: underline;
		transition: opacity var(--transition);
		@media (hover: hover) {
			&:hover {
				opacity: var(--opacity);
			}
		}
		&:active {
			opacity: var(--opacity);
		}
	}

	.textCurrent {
		color: var(--color-primary);
	}

	@media (min-width: 640px) {
		.crumbs {
			gap: calc(var(--spacing-4) * 1px);
			padding-bottom: calc(var(--spacing-1) * 1px);
			width: min(100%, 1200px);
		}
		.item {
			&:not(:last-of-type)::after {
				border-right: 2px solid var(--color-dark);
				border-top: 2px solid var(--color-dark);
				height: calc(var(--spacing-1) * 1px);
				right: calc(var(--spacing-2) * -1px);
				width: calc(var(--spacing-1) * 1px);
			}
		}
		.link,
		.textCurrent {
			font-size: calc(var(--font-size-2) * 1px);
		}
	}

	@media (max-width: 639px) {
		.crumbs {
			gap: calc(var(--calc-sp) * var(--spacing-4));
			padding-bottom: calc(var(--calc-sp) * var(--spacing-1));
			width: 100%;
		}
		.item {
			&:not(:last-of-type)::after {
				border-right: calc(var(--calc-sp) * 2) solid var(--color-dark);
				border-top: calc(var(--calc-sp) * 2) solid var(--color-dark);
				height: calc(var(--calc-sp) * var(--spacing-1));
				right: calc(var(--calc-sp) * var(--spacing-2) * -1);
				width: calc(var(--calc-sp) * var(--spacing-1));
			}
		}
		.link,
		.textCurrent {
			font-size: calc(var(--calc-sp) * var(--font-size-2));
		}
	}
</style>
