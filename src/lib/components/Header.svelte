<script lang="ts">
	import { siteData } from '#lib/constants/siteData';
	import { paths } from '#lib/constants/paths';
	import Inner from '#lib/components/Inner.svelte';

	let { isLoggedIn }: { isLoggedIn: boolean } = $props();
</script>

<header class="header">
	<Inner>
		<div class="inner">
			<a class="logo" href={paths.home}>
				<img class="logoImage" src="/logo.svg" alt="" width="52" height="52" />
				<span>{siteData.siteName}</span>
			</a>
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
		align-items: center;
		color: var(--color-white);
		display: inline-flex;
		font-weight: 700;
		text-decoration: none;
	}
	.logo span {
		color: inherit;
	}
	.logoImage {
		background-color: var(--color-white);
		display: block;
		flex-shrink: 0;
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
			gap: calc(var(--spacing-1) * 1px);
		}
		.logoImage {
			border-radius: calc(var(--border-radius) * 1px);
			height: 52px;
			padding: 4px;
			width: 52px;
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
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
		.logoImage {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			height: calc(var(--calc-sp) * 44);
			padding: calc(var(--calc-sp) * 4);
			width: calc(var(--calc-sp) * 44);
		}
		.authLink {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			font-size: calc(var(--calc-sp) * var(--font-size-1));
			padding: calc(var(--calc-sp) * var(--spacing-1)) calc(var(--calc-sp) * var(--spacing-2));
		}
	}
</style>
