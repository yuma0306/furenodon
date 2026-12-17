<script lang="ts">
	import CardImage from '#lib/components/CardImage.svelte';
	import CardImageList from '#lib/components/CardImageList.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { paths } from '#lib/constants/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Inner>
	<Stack size={3} variant="div">
		{#if data.myPhraseCategories !== null}
			<Stack size={2} variant="section">
				<Typography size={4} variant="h2" color="secondary" weight="bold" align="center">
					マイフレーズ
				</Typography>
				{#if data.myPhraseCategories.length > 0}
					<CardImageList>
						{#each data.myPhraseCategories as item (item.id)}
							<CardImage href={paths.myPhrase(item.id)} title={item.title} />
						{/each}
					</CardImageList>
				{/if}
			</Stack>
		{/if}
		<Stack size={2} variant="section">
			<Typography size={4} variant="h2" color="secondary" weight="bold" align="center">
				フレーズ集
			</Typography>
			{#if data.phraseCollections.length > 0}
				<CardImageList>
					{#each data.phraseCollections as item (item.id)}
						<CardImage href={paths.phrase(item.id)} title={item.title} />
					{/each}
				</CardImageList>
			{/if}
		</Stack>
	</Stack>
</Inner>
