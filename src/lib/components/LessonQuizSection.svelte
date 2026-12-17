<script lang="ts">
	import { untrack } from 'svelte';
	import Button from '#lib/components/Button.svelte';
	import InputText from '#lib/components/InputText.svelte';
	import PhraseDiff from '#lib/components/PhraseDiff.svelte';
	import Progress from '#lib/components/Progress.svelte';
	import QuestionCard from '#lib/components/QuestionCard.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { splitLessonTarget, type LessonMode } from '#lib/functions/lesson';
	import type { Phrase } from '#lib/types/database';

	let {
		currentIndex,
		total,
		phrase,
		showAnswer,
		showDiff,
		speechLang,
		lessonMode = 'th',
		onShowAnswerChange,
		onShowDiffChange,
		isCorrect,
		userInput = $bindable(''),
		onUserInputChange,
		onAdvance,
		onBack,
		onSkip
	}: {
		currentIndex: number;
		total: number;
		phrase: Phrase;
		showAnswer: boolean;
		showDiff: boolean;
		speechLang: string;
		lessonMode?: LessonMode;
		onShowAnswerChange: (value: boolean) => void;
		onShowDiffChange: (value: boolean) => void;
		isCorrect: boolean;
		userInput: string;
		onUserInputChange: (value: string) => void;
		onAdvance: () => void;
		onBack: () => void;
		onSkip: () => void;
	} = $props();

	const split = $derived(splitLessonTarget(phrase, lessonMode));
	const isEnglishMode = $derived(lessonMode === 'en');
	const targetPhrase = $derived(isEnglishMode ? phrase.english : phrase.phrase);
	const targetVoiceLang = $derived(isEnglishMode ? 'en-US' : speechLang);
	const inputLang = $derived(isEnglishMode ? 'en' : 'th');
	const inputPlaceholder = $derived(isEnglishMode ? '英語を入力' : 'タイ語を入力');

	$effect(() => {
		const value = userInput;
		untrack(() => {
			onUserInputChange(value);
		});
	});
</script>

<Stack size={2} variant="section">
	<Stack size={1} variant="div">
		<Typography size={2} variant="p" color="dark" weight="bold" align="center">
			{currentIndex + 1} / {total}
		</Typography>
		<Progress value={currentIndex} max={total} />
	</Stack>
	<QuestionCard
		meaning={phrase.meaning}
		phrase={targetPhrase}
		{showAnswer}
		{showDiff}
		speechLang={targetVoiceLang}
		{onShowAnswerChange}
		{onShowDiffChange}
	/>
	<div class="inputRow">
		<div class="inputWrap">
			<InputText
				{isCorrect}
				bind:value={userInput}
				placeholder={inputPlaceholder}
				lang={inputLang}
				disabled={isCorrect}
			/>
		</div>
		{#if split.particle}
			<span class="particle">{split.particle}</span>
		{/if}
	</div>
	{#if showDiff}
		<PhraseDiff
			input={userInput}
			expected={split.core}
			particle={split.particle}
			lang={inputLang}
		/>
	{/if}
	{#if isCorrect}
		<Button variant="button" color="success" onclick={onAdvance}>次へ</Button>
	{:else}
		<div class="actions">
			<Button
				variant="button"
				color="secondary"
				isFloating
				marginInline={false}
				onclick={onBack}
				disabled={currentIndex === 0}
			>
				戻る
			</Button>
			<Button variant="button" color="secondary" isFloating marginInline={false} onclick={onSkip}>
				スキップ
			</Button>
		</div>
	{/if}
</Stack>

<style>
	.inputRow {
		align-items: center;
		display: flex;
		width: 100%;
	}

	.inputWrap {
		flex: 1;
		min-width: 0;
	}

	.particle {
		color: var(--color-primary);
		flex-shrink: 0;
		font-weight: 700;
		white-space: nowrap;
	}

	.actions {
		display: flex;
		width: 100%;
	}

	@media (min-width: 640px) {
		.inputRow {
			gap: calc(var(--spacing-1) * 1px);
		}
		.particle {
			font-size: calc(var(--font-size-3) * 1px);
		}
		.actions {
			gap: calc(var(--spacing-1) * 1px);
		}
	}

	@media (max-width: 639px) {
		.inputRow {
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
		.particle {
			font-size: calc(var(--calc-sp) * var(--font-size-3));
		}
		.actions {
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
	}
</style>
