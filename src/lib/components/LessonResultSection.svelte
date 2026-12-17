<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import Card from '#lib/components/Card.svelte';
	import PhraseCard from '#lib/components/PhraseCard.svelte';
	import Progress from '#lib/components/Progress.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import type { LessonResult } from '#lib/types/database';

	let {
		correctCount,
		total,
		results,
		speechLang,
		backHref
	}: {
		correctCount: number;
		total: number;
		results: LessonResult[];
		speechLang: string;
		backHref: string;
	} = $props();
</script>

<Stack size={3} variant="section">
	<Stack size={1} variant="div">
		<Typography size={4} variant="h1" color="secondary" weight="bold" align="center">
			結果：{correctCount} / {total} 問正解
		</Typography>
		<Progress value={correctCount} max={total} />
	</Stack>
	<Stack size={2} variant="ul">
		{#each results as result, index (`${result.phrase.fieldId}-${index}`)}
			<Card variant="li" borderColor={result.correct ? 'success' : 'warning'} hasBorderLeft>
				<PhraseCard phrase={result.phrase} {speechLang} />
			</Card>
		{/each}
	</Stack>
	<Button variant="a" color="secondary" href={backHref}>一覧へ戻る</Button>
</Stack>
