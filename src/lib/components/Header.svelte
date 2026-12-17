<script lang="ts">
	import { siteData } from '#lib/constants/siteData';
	import { paths } from '#lib/constants/paths';
	import Inner from '#lib/components/Inner.svelte';

	let { isLoggedIn }: { isLoggedIn: boolean } = $props();
</script>

<header class="header">
	<Inner>
		<div class="inner">
			<a class="logo" href={paths.home}>{siteData.siteName}</a>
			<a class="authLink" href={isLoggedIn ? paths.member : paths.login}>
				{isLoggedIn ? 'マイページ' : 'ログイン'}
			</a>
		</div>
	</Inner>
</header>

<style>
	.header {
		background-color: var(--color-primary);
	}
	.inner {
		align-items: center;
		display: flex;
		gap: calc(var(--spacing-2) * 1px);
		justify-content: space-between;
	}
	.logo {
		color: var(--color-white);
		font-weight: 700;
		text-decoration: none;
	}
	.authLink {
		border: 1px solid var(--color-white);
		color: var(--color-white);
		flex-shrink: 0;
		font-weight: 500;
		line-height: 1;
		text-decoration: none;
		transition:
			background-color var(--transition),
			color var(--transition),
			opacity var(--transition);
	}

	@media (min-width: 640px) {
		.header {
			padding: calc(var(--spacing-2) * 1px);
		}
		.logo {
			font-size: calc(var(--font-size-3) * 1px);
		}
		.authLink {
			border-radius: calc(var(--border-radius) * 1px);
			font-size: calc(var(--font-size-2) * 1px);
			padding: calc(var(--spacing-1) * 1px) calc(var(--spacing-2) * 1px);
		}
	}

	@media (max-width: 639px) {
		.header {
			padding: calc(var(--calc-sp) * var(--spacing-2));
		}
		.inner {
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
		.logo {
			font-size: calc(var(--calc-sp) * var(--font-size-3));
		}
		.authLink {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			font-size: calc(var(--calc-sp) * var(--font-size-1));
			padding: calc(var(--calc-sp) * var(--spacing-1)) calc(var(--calc-sp) * var(--spacing-2));
		}
	}
</style>
