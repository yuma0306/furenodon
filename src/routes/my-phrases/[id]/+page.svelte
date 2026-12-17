<script lang="ts">
	import { onDestroy } from 'svelte';
	import { goto } from '$app/navigation';
	import Card from '#lib/components/Card.svelte';
	import CardGrid from '#lib/components/CardGrid.svelte';
	import Crumbs from '#lib/components/Crumbs.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import PairPageLink from '#lib/components/PairPageLink.svelte';
	import PhraseCard from '#lib/components/PhraseCard.svelte';
	import PhraseDetailNoteButton from '#lib/components/PhraseDetailNoteButton.svelte';
	import PhraseDetailStickyBar from '#lib/components/PhraseDetailStickyBar.svelte';
	import PhraseDetailToolbar from '#lib/components/PhraseDetailToolbar.svelte';
	import PhraseLessonCheckbox from '#lib/components/PhraseLessonCheckbox.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { paths } from '#lib/constants/paths';
	import {
		allLessonIndices,
		getLessonTargetText,
		pickRandomIndices,
		type LessonMode
	} from '#lib/functions/lesson';
	import { saveLessonIndices } from '#lib/functions/lessonSession';
	import { createAutoPlayPhrases } from '#lib/stores/autoPlayPhrases.svelte';
	import { createThaiVisibility } from '#lib/stores/thaiVisibility.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let showThai = $state(true);
	let showEnglish = $state(true);
	let lessonMode = $state<LessonMode>('th');
	let selected = $derived(Array<boolean>(data.category.phrases.length).fill(false));

	const visibility = createThaiVisibility();
	const autoPlay = createAutoPlayPhrases();

	const selectedIndices = $derived(selected.flatMap((checked, index) => (checked ? [index] : [])));
	const allSelected = $derived(
		data.category.phrases.length > 0 && selectedIndices.length === data.category.phrases.length
	);
	const hasEnglishPhrases = $derived(
		data.category.phrases.some((phrase) => Boolean(phrase.english?.trim()))
	);
	const targetIndices = $derived(
		data.category.phrases.flatMap((phrase, index) =>
			getLessonTargetText(phrase, lessonMode).trim() ? [index] : []
		)
	);
	const targetIndexSet = $derived(new Set(targetIndices));
	const selectedTargetIndices = $derived(
		selectedIndices.filter((index) => targetIndexSet.has(index))
	);
	const canStartSelected = $derived(selectedTargetIndices.length > 0);
	const hasPhrases = $derived(targetIndices.length > 0);

	function setAllSelected(checked: boolean) {
		selected = Array<boolean>(data.category.phrases.length).fill(checked);
	}

	function togglePhrase(index: number) {
		selected = selected.map((checked, i) => (i === index ? !checked : checked));
	}

	async function startRandomLesson() {
		if (!hasPhrases) return;
		saveLessonIndices('my-phrase', data.category.id, pickRandomIndices(targetIndices));
		await goto(paths.myPhraseLesson(data.category.id, lessonMode));
	}

	async function startAllLesson() {
		if (!canStartSelected) return;
		saveLessonIndices('my-phrase', data.category.id, allLessonIndices(selectedTargetIndices));
		await goto(paths.myPhraseLesson(data.category.id, lessonMode));
	}

	onDestroy(() => {
		autoPlay.stop();
	});
</script>

<Stack size={2} variant="div">
	<Crumbs items={[{ text: data.category.title, href: paths.myPhrase(data.category.id) }]} />
	<Inner>
		<Stack size={2} variant="section">
			<PairPageLink href={paths.memberPhrasesDetail(data.category.id)}>編集</PairPageLink>
			<Typography size={5} variant="h1" color="secondary" weight="bold" align="center">
				{data.category.title}
			</Typography>
			<PhraseDetailToolbar
				{allSelected}
				onAllSelectedChange={setAllSelected}
				{showThai}
				onShowThaiChange={(checked: boolean) => {
					showThai = checked;
				}}
				{showEnglish}
				onShowEnglishChange={(checked: boolean) => {
					showEnglish = checked;
				}}
			/>
			{#if data.category.phrases.length > 0}
				<CardGrid>
					{#each data.category.phrases as phrase, index (`${phrase.fieldId}-${index}`)}
						<Card
							variant="li"
							borderColor={autoPlay.playingIndex === index ? 'primary' : 'gray'}
							hasBorderLeft={false}
							hasRelative
						>
							{#if phrase.note?.trim()}
								<PhraseDetailNoteButton note={phrase.note.trim()} />
							{/if}
							<PhraseLessonCheckbox
								checked={Boolean(selected[index])}
								onchange={() => togglePhrase(index)}
								isAbsolute
								ariaLabel="テストに含める"
							/>
							<PhraseCard
								{phrase}
								hideThai={visibility.hideThai}
								hideEnglish={visibility.hideEnglish}
								hideMeaning={visibility.hideMeaning}
								{showThai}
								{showEnglish}
								speechLang={data.category.speechLang}
							/>
						</Card>
					{/each}
				</CardGrid>
			{/if}
			<PhraseDetailStickyBar
				{canStartSelected}
				{hasPhrases}
				{hasEnglishPhrases}
				isAutoPlaying={autoPlay.isAutoPlaying}
				hideThai={visibility.hideThai}
				hideEnglish={visibility.hideEnglish}
				hideMeaning={visibility.hideMeaning}
				{lessonMode}
				onLessonModeChange={(mode: LessonMode) => {
					lessonMode = mode;
				}}
				onToggleAutoPlay={() =>
					autoPlay.toggle({
						phrases: data.category.phrases,
						speechLang: data.category.speechLang,
						showThai,
						showEnglish
					})}
				onStartRandomLesson={() => void startRandomLesson()}
				onStartAllLesson={() => void startAllLesson()}
				onToggleHideThai={() => visibility.toggleHideThai()}
				onToggleHideEnglish={() => visibility.toggleHideEnglish()}
				onToggleHideMeaning={() => visibility.toggleHideMeaning()}
			/>
		</Stack>
	</Inner>
</Stack>
