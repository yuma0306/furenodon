<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import PlayIcon from '#lib/components/Icon/PlayIcon.svelte';
	import StopIcon from '#lib/components/Icon/StopIcon.svelte';
	import ScrollToEdgeButton from '#lib/components/ScrollToEdgeButton.svelte';
	import ToggleRevealButton from '#lib/components/ToggleRevealButton.svelte';
	import { maxLessonItems, type LessonMode } from '#lib/functions/lesson';

	let {
		canStartSelected,
		hasPhrases,
		hasEnglishPhrases = true,
		isAutoPlaying = false,
		hideThai,
		hideEnglish = false,
		hideMeaning = false,
		lessonMode = 'th',
		onLessonModeChange,
		onToggleAutoPlay,
		onStartRandomLesson,
		onStartAllLesson,
		onToggleHideThai,
		onToggleHideEnglish,
		onToggleHideMeaning
	}: {
		canStartSelected: boolean;
		hasPhrases: boolean;
		hasEnglishPhrases?: boolean;
		isAutoPlaying?: boolean;
		hideThai: boolean;
		hideEnglish?: boolean;
		hideMeaning?: boolean;
		lessonMode?: LessonMode;
		onLessonModeChange?: (mode: LessonMode) => void;
		onToggleAutoPlay?: () => void;
		onStartRandomLesson: () => void;
		onStartAllLesson: () => void;
		onToggleHideThai: () => void;
		onToggleHideEnglish?: () => void;
		onToggleHideMeaning?: () => void;
	} = $props();
</script>

<div class="stickyBar">
	<div class="toggles">
		{#if onToggleAutoPlay}
			<button
				type="button"
				class="autoPlayButton"
				data-active={isAutoPlaying}
				aria-pressed={isAutoPlaying}
				aria-label={isAutoPlaying ? '聞き流しを停止' : 'すべて聞き流す'}
				title={isAutoPlaying ? '聞き流しを停止' : 'すべて聞き流す'}
				disabled={!hasPhrases}
				onclick={onToggleAutoPlay}
			>
				{#if isAutoPlaying}
					<StopIcon />
				{:else}
					<PlayIcon />
				{/if}
			</button>
		{/if}
		<ScrollToEdgeButton direction="top" />
		<ScrollToEdgeButton direction="bottom" />
		<ToggleRevealButton label="TH" expanded={!hideThai} onclick={onToggleHideThai} />
		{#if onToggleHideEnglish}
			<ToggleRevealButton label="EN" expanded={!hideEnglish} onclick={onToggleHideEnglish} />
		{/if}
		{#if onToggleHideMeaning}
			<ToggleRevealButton label="JP" expanded={!hideMeaning} onclick={onToggleHideMeaning} />
		{/if}
	</div>
	<div class="actions">
		{#if onLessonModeChange}
			<div class="modeGroup" role="group" aria-label="テスト言語">
				<button
					type="button"
					class="modeButton"
					data-active={lessonMode === 'th'}
					aria-pressed={lessonMode === 'th'}
					onclick={() => onLessonModeChange('th')}
				>
					TH
				</button>
				<button
					type="button"
					class="modeButton"
					data-active={lessonMode === 'en'}
					aria-pressed={lessonMode === 'en'}
					disabled={!hasEnglishPhrases}
					onclick={() => onLessonModeChange('en')}
				>
					EN
				</button>
			</div>
		{/if}
		<Button
			color="secondary"
			variant="button"
			isFloating
			marginInline={false}
			onclick={onStartRandomLesson}
			disabled={!hasPhrases}
		>
			{`ランダム${maxLessonItems}問`}
		</Button>
		<Button
			color="secondary"
			variant="button"
			isFloating
			marginInline={false}
			onclick={onStartAllLesson}
			disabled={!canStartSelected}
		>
			選択した問題
		</Button>
	</div>
</div>

<style>
	.stickyBar {
		display: flex;
		flex-direction: column;
		position: sticky;
		z-index: var(--z-sticky);
	}

	.toggles {
		display: flex;
		justify-content: flex-end;
	}

	.autoPlayButton {
		align-items: center;
		background: var(--color-primary-10);
		border: 1px solid var(--color-primary);
		color: var(--color-primary);
		cursor: pointer;
		display: inline-flex;
		justify-content: center;
		transition: opacity var(--transition);
		&[data-active='true'] {
			background: var(--color-primary);
			color: var(--color-white);
		}
		&:disabled {
			cursor: not-allowed;
			opacity: 0.4;
		}
	}

	.modeGroup {
		background: var(--color-white);
		border: 1px solid var(--color-primary);
		display: inline-flex;
		flex-shrink: 0;
		overflow: hidden;
	}

	.modeButton {
		align-items: center;
		background: var(--color-white);
		color: var(--color-primary);
		cursor: pointer;
		display: inline-flex;
		font-weight: 700;
		justify-content: center;
		line-height: 1;
		transition: opacity var(--transition);
		&[data-active='true'] {
			background: var(--color-primary);
			color: var(--color-white);
		}
		&:disabled {
			cursor: not-allowed;
			opacity: 0.4;
		}
	}

	.actions {
		align-items: stretch;
		display: flex;
	}

	@media (min-width: 640px) {
		.stickyBar {
			bottom: calc(var(--spacing-2) * 1px);
			gap: calc(var(--spacing-1) * 1px);
		}
		.toggles,
		.actions {
			gap: calc(var(--spacing-1) * 1px);
		}
		.modeGroup,
		.autoPlayButton {
			border-radius: calc(var(--border-radius) * 1px);
		}
		.autoPlayButton {
			padding: calc(var(--spacing-1) * 1px);
		}
		.modeButton {
			font-size: calc(var(--font-size-2) * 1px);
			padding-inline: calc(var(--spacing-2) * 1px);
		}
	}

	@media (max-width: 639px) {
		.stickyBar {
			bottom: calc(var(--calc-sp) * var(--spacing-2));
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
		.toggles,
		.actions {
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
		.modeGroup,
		.autoPlayButton {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
		}
		.autoPlayButton {
			padding: calc(var(--calc-sp) * var(--spacing-1));
		}
		.modeButton {
			font-size: calc(var(--calc-sp) * var(--font-size-1));
			padding-inline: calc(var(--calc-sp) * var(--spacing-2));
		}
		.actions :global(.button) {
			font-size: calc(var(--calc-sp) * var(--font-size-1));
		}
	}
</style>
