<script lang="ts">
	import '../styles/reset.css';
	import '../styles/app.css';
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { siteData } from '#lib/constants/siteData';
	import { getSiteUrl } from '#lib/functions/supabaseEnv';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import ModalHost from '#lib/components/ModalHost.svelte';
	import ToastHost from '#lib/components/ToastHost.svelte';

	let { data, children }: { data: { user: unknown }; children: Snippet } = $props();

	const ogImageUrl = $derived(`${getSiteUrl(page.url.origin)}/ogp.png`);
</script>

<svelte:head>
	<title>{siteData.siteName}</title>
	<meta
		name="description"
		content="タイ語・英語・日本語のフレーズ学習とタイピング練習アプリ「フレノドン」"
	/>
	<meta property="og:title" content={siteData.siteName} />
	<meta
		property="og:description"
		content="タイ語・英語・日本語のフレーズ学習とタイピング練習アプリ「フレノドン」"
	/>
	<meta property="og:type" content="website" />
	<meta property="og:image" content={ogImageUrl} />
</svelte:head>

<div class="wrapper">
	<Header isLoggedIn={Boolean(data.user)} />
	<main class="main">
		{@render children()}
	</main>
	<Footer />
</div>
<ModalHost />
<ToastHost />

<style>
	.wrapper {
		display: flex;
		flex-direction: column;
		justify-content: flex-start;
		min-height: 100dvh;
	}
	.main {
		flex: 1;
		position: relative;
	}
	@media (min-width: 640px) {
		.main {
			padding: calc(var(--spacing-5) * 1px) calc(var(--spacing-2) * 1px);
		}
	}
	@media (max-width: 639px) {
		.main {
			padding: calc(var(--calc-sp) * var(--spacing-5)) calc(var(--calc-sp) * var(--spacing-2));
		}
	}
</style>
