<script lang="ts">
	import { onMount } from 'svelte';
	import Crumbs from '#lib/components/Crumbs.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import LessonQuizSection from '#lib/components/LessonQuizSection.svelte';
	import LessonResultSection from '#lib/components/LessonResultSection.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import { paths } from '#lib/constants/paths';
	import { resolveSpeechLang } from '#lib/constants/speechLangs';
	import { createPhraseLesson } from '#lib/stores/phraseLesson.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const speechLang = $derived(resolveSpeechLang(data.collection.speechLang));
	const lesson = $derived(
		createPhraseLesson('phrase', data.collection.id, data.collection.phrases)
	);

	onMount(() => {
		lesson.init();
	});

	const showQuiz = $derived(Boolean(lesson.currentPhrase && !lesson.isFinished));
	const showResults = $derived(!showQuiz && lesson.phrases.length > 0);
</script>

<Inner>
	<Stack size={2} variant="div">
		<Crumbs
			items={[
				{ text: data.collection.title, href: paths.phrase(data.collection.id) },
				{ text: 'テスト', href: paths.phraseLesson(data.collection.id) }
			]}
		/>
		{#if lesson.ready}
			{#if showQuiz && lesson.currentPhrase}
				<LessonQuizSection
					currentIndex={lesson.currentIndex}
					total={lesson.total}
					phrase={lesson.currentPhrase}
					showAnswer={lesson.showAnswer}
					showDiff={lesson.showDiff}
					{speechLang}
					onShowAnswerChange={(val: boolean) => {
						lesson.showAnswer = val;
					}}
					onShowDiffChange={(val: boolean) => {
						lesson.showDiff = val;
					}}
					isCorrect={lesson.isCorrect}
					bind:userInput={lesson.userInput}
					onUserInputChange={(val: string) => lesson.handleUserInputChange(val)}
					onAdvance={() => lesson.handleAdvance()}
					onBack={() => lesson.handleGoBack()}
					onSkip={() => lesson.handleSkipPhrase()}
				/>
			{:else if showResults}
				<LessonResultSection
					correctCount={lesson.correctCount}
					total={lesson.total}
					results={lesson.results}
					{speechLang}
					backHref={paths.phrase(data.collection.id)}
				/>
			{/if}
		{/if}
	</Stack>
</Inner>
