<script lang="ts">
	import { onDestroy } from 'svelte';
	import { goto } from '$app/navigation';
	import Card from '#lib/components/Card.svelte';
	import Crumbs from '#lib/components/Crumbs.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import PhraseCard from '#lib/components/PhraseCard.svelte';
	import PhraseDetailStickyBar from '#lib/components/PhraseDetailStickyBar.svelte';
	import PhraseDetailToolbar from '#lib/components/PhraseDetailToolbar.svelte';
	import PhraseLessonCheckbox from '#lib/components/PhraseLessonCheckbox.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { paths } from '#lib/constants/paths';
	import { resolveSpeechLang } from '#lib/constants/speechLangs';
	import { allLessonIndices, allPhraseIndices, pickRandomIndices } from '#lib/functions/lesson';
	import { saveLessonIndices } from '#lib/functions/lessonSession';
	import { createAutoPlayPhrases } from '#lib/stores/autoPlayPhrases.svelte';
	import { createThaiVisibility } from '#lib/stores/thaiVisibility.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let selected = $derived(Array<boolean>(data.collection.phrases.length).fill(false));

	const visibility = createThaiVisibility();
	const autoPlay = createAutoPlayPhrases();
	const speechLang = $derived(resolveSpeechLang(data.collection.speechLang));
	const selectedIndices = $derived(selected.flatMap((checked, index) => (checked ? [index] : [])));
	const allSelected = $derived(
		data.collection.phrases.length > 0 && selectedIndices.length === data.collection.phrases.length
	);
	const canStartSelected = $derived(selectedIndices.length > 0);
	const hasPhrases = $derived(data.collection.phrases.length > 0);

	function setAllSelected(checked: boolean) {
		selected = Array<boolean>(data.collection.phrases.length).fill(checked);
	}

	function togglePhrase(index: number) {
		selected = selected.map((checked, i) => (i === index ? !checked : checked));
	}

	async function startRandomLesson() {
		if (!hasPhrases) return;
		saveLessonIndices(
			'phrase',
			data.collection.id,
			pickRandomIndices(allPhraseIndices(data.collection.phrases.length))
		);
		await goto(paths.phraseLesson(data.collection.id));
	}

	async function startAllLesson() {
		if (!canStartSelected) return;
		saveLessonIndices('phrase', data.collection.id, allLessonIndices(selectedIndices));
		await goto(paths.phraseLesson(data.collection.id));
	}

	onDestroy(() => {
		autoPlay.stop();
	});
</script>

<Inner>
	<Stack size={2} variant="section">
		<Crumbs items={[{ text: data.collection.title, href: paths.phrase(data.collection.id) }]} />
		<Typography size={5} variant="h1" color="secondary" weight="bold" align="center">
			{data.collection.title}
		</Typography>
		<PhraseDetailToolbar {allSelected} onAllSelectedChange={setAllSelected} />
		{#if data.collection.phrases.length > 0}
			<Stack size={2} variant="ul">
				{#each data.collection.phrases as phrase, index (`${phrase.fieldId}-${index}`)}
					<Card
						variant="li"
						borderColor={autoPlay.playingIndex === index ? 'primary' : 'gray'}
						hasBorderLeft
						hasRelative
					>
						<PhraseLessonCheckbox
							checked={Boolean(selected[index])}
							onchange={() => togglePhrase(index)}
							isAbsolute
							ariaLabel="テストに含める"
						/>
						<PhraseCard {phrase} hideThai={visibility.hideThai} {speechLang} />
					</Card>
				{/each}
			</Stack>
		{/if}
		<PhraseDetailStickyBar
			{canStartSelected}
			{hasPhrases}
			isAutoPlaying={autoPlay.isAutoPlaying}
			hideThai={visibility.hideThai}
			onToggleAutoPlay={() =>
				autoPlay.toggle({
					phrases: data.collection.phrases,
					speechLang
				})}
			onStartRandomLesson={() => void startRandomLesson()}
			onStartAllLesson={() => void startAllLesson()}
			onToggleHideThai={() => visibility.toggleHideThai()}
		/>
	</Stack>
</Inner>
