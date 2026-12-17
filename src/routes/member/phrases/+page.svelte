<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import CardImage from '#lib/components/CardImage.svelte';
	import CardImageList from '#lib/components/CardImageList.svelte';
	import Crumbs from '#lib/components/Crumbs.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { paths } from '#lib/constants/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const hasCategories = $derived(!data.errorMessage && (data.categories?.length ?? 0) > 0);
	const isEmpty = $derived(!data.errorMessage && (data.categories?.length ?? 0) === 0);
</script>

<Inner>
	<Stack size={3} variant="section">
		<Crumbs
			items={[
				{ text: 'マイページ', href: paths.member },
				{ text: 'フレーズ管理', href: paths.memberPhrases }
			]}
		/>
		<Typography size={5} variant="h1" color="secondary" weight="bold" align="center">
			フレーズ管理
		</Typography>
		<div class="actions">
			<Button variant="a" color="secondary" href={paths.memberPhrasesRegister}>
				フレーズを追加
			</Button>
		</div>
		{#if data.errorMessage}
			<Typography size={2} variant="p" color="secondary" weight="bold" align="center">
				{data.errorMessage}
			</Typography>
		{:else if isEmpty}
			<Typography size={2} variant="p" color="dark" weight="normal" align="center">
				まだ登録されていません。
			</Typography>
		{:else if hasCategories && data.categories}
			<CardImageList>
				{#each data.categories as category (category.id)}
					<CardImage
						href={paths.memberPhrasesDetail(category.id)}
						title={category.title ?? '無題'}
					/>
				{/each}
			</CardImageList>
		{/if}
	</Stack>
</Inner>

<style>
	.actions {
		display: flex;
		justify-content: center;
	}
</style>
