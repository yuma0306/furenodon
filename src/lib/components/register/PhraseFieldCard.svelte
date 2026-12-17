<script lang="ts">
	import NoteIcon from '#lib/components/Icon/NoteIcon.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import CategoryTextField from '#lib/components/register/CategoryTextField.svelte';
	import FieldMenu from '#lib/components/register/FieldMenu.svelte';
	import PhraseAddButton from '#lib/components/register/PhraseAddButton.svelte';
	import PhraseAddButtonWrapper from '#lib/components/register/PhraseAddButtonWrapper.svelte';
	import PhraseNoteModal from '#lib/components/register/PhraseNoteModal.svelte';
	import WordFieldCard from '#lib/components/register/WordFieldCard.svelte';
	import { maxPhrasesPerCategory, maxWordsPerPhrase } from '#lib/constants/myCategoryLimits';
	import { createWord } from '#lib/functions/fieldFactory';
	import type { MenuState, PhraseField } from '#lib/types/myCategoryRegister';

	let {
		phrase = $bindable(),
		phraseIndex,
		phraseCount,
		openMenu,
		onToggleMenu,
		onInsertPhrase,
		onMovePhrase,
		onRemovePhrase,
		onCloseMenu
	}: {
		phrase: PhraseField;
		phraseIndex: number;
		phraseCount: number;
		openMenu: MenuState;
		onToggleMenu: (menu: Exclude<MenuState, null>) => void;
		onInsertPhrase: (index: number) => void;
		onMovePhrase: (fromIndex: number, toIndex: number) => void;
		onRemovePhrase: (index: number) => void;
		onCloseMenu: () => void;
	} = $props();

	let isNoteOpen = $state(false);
	const isOpen = $derived(openMenu?.type === 'phrase' && openMenu.id === phrase.id);
	const canAddWord = $derived(phrase.words.length < maxWordsPerPhrase);

	function insertWord(index: number) {
		if (!canAddWord) return;
		phrase.words.splice(index, 0, createWord());
	}

	function moveWord(fromIndex: number, toIndex: number) {
		if (toIndex < 0 || toIndex >= phrase.words.length) return;
		const [moved] = phrase.words.splice(fromIndex, 1);
		if (moved) {
			phrase.words.splice(toIndex, 0, moved);
		}
	}

	function removeWord(index: number) {
		phrase.words.splice(index, 1);
	}
</script>

<article class="phraseCard">
	<Stack variant="div" size={1}>
		<CategoryTextField
			id={`phrase-${phrase.id}`}
			inputLabel="タイ語"
			placeholder="タイ語"
			bind:value={phrase.phrase}
		>
			{#snippet labelAction()}
				<div class="headerActions">
					<button
						type="button"
						class="noteButton"
						data-has-note={Boolean(phrase.note.trim())}
						aria-label="メモを編集"
						title="メモを編集"
						onclick={() => {
							isNoteOpen = true;
						}}
					>
						<NoteIcon />
					</button>
					<div class="menuWrap">
						<button
							type="button"
							class="menuButton"
							aria-label="フレーズメニュー"
							aria-expanded={isOpen}
							onclick={() => onToggleMenu({ type: 'phrase', id: phrase.id })}
						>
							⋮
						</button>
						{#if isOpen}
							<FieldMenu
								canInsert={phraseCount < maxPhrasesPerCategory}
								canMoveUp={phraseIndex > 0}
								canMoveDown={phraseIndex < phraseCount - 1}
								canRemove={true}
								onInsertAbove={() => onInsertPhrase(phraseIndex)}
								onInsertBelow={() => onInsertPhrase(phraseIndex + 1)}
								onMoveUp={() => onMovePhrase(phraseIndex, phraseIndex - 1)}
								onMoveDown={() => onMovePhrase(phraseIndex, phraseIndex + 1)}
								onRemove={() => onRemovePhrase(phraseIndex)}
								onClose={onCloseMenu}
							/>
						{/if}
					</div>
				</div>
			{/snippet}
		</CategoryTextField>
		<CategoryTextField
			id={`english-${phrase.id}`}
			inputLabel="英語"
			placeholder="英語"
			bind:value={phrase.english}
		/>
		<CategoryTextField
			id={`meaning-${phrase.id}`}
			inputLabel="日本語"
			placeholder="日本語"
			bind:value={phrase.meaning}
		/>
		<div class="wordsSection">
			{#if phrase.words.length === 0}
				<PhraseAddButton onclick={() => insertWord(0)} position="start" layer="secound" />
			{:else}
				{#each phrase.words as wordItem, wordIndex (wordItem.id)}
					<WordFieldCard
						bind:word={phrase.words[wordIndex]}
						{wordIndex}
						wordCount={phrase.words.length}
						{openMenu}
						{onToggleMenu}
						onInsertWord={insertWord}
						onMoveWord={moveWord}
						onRemoveWord={removeWord}
						{onCloseMenu}
					/>
					{#if canAddWord}
						<PhraseAddButtonWrapper layer="secound">
							<PhraseAddButton
								onclick={() => insertWord(wordIndex + 1)}
								position="center"
								layer="secound"
								isAbsolute
							/>
						</PhraseAddButtonWrapper>
					{/if}
				{/each}
			{/if}
			{#if !canAddWord}
				<Typography size={1} variant="p" color="gray" weight="normal" align="left">
					単語は最大{maxWordsPerPhrase}件までです
				</Typography>
			{/if}
		</div>
	</Stack>
</article>

{#if isNoteOpen}
	<PhraseNoteModal
		note={phrase.note}
		onSave={(val: string) => {
			phrase.note = val;
		}}
		onClose={() => {
			isNoteOpen = false;
		}}
	/>
{/if}

<style>
	.phraseCard {
		display: grid;
		gap: calc(var(--spacing-1) * 1px);
		position: relative;
	}
	.headerActions {
		align-items: center;
		display: flex;
		gap: calc(var(--spacing-1) * 1px);
		margin-left: auto;
	}
	.noteButton {
		align-items: center;
		background-color: transparent;
		border-radius: calc(var(--border-radius) * 1px);
		cursor: pointer;
		display: inline-flex;
		justify-content: center;
		min-height: 32px;
		min-width: 32px;
		opacity: 0.45;
		&[data-has-note='true'] {
			opacity: 1;
		}
	}
	.menuWrap {
		position: relative;
	}
	.menuButton {
		align-items: center;
		background: transparent;
		color: var(--color-primary);
		cursor: pointer;
		display: inline-flex;
		font-size: calc(var(--font-size-3) * 1px);
		justify-content: center;
		min-height: 32px;
		min-width: 32px;
	}
	.wordsSection {
		border-left: 1px solid var(--color-input-50);
		display: grid;
		gap: calc(var(--spacing-1) * 1px);
		padding-inline-start: calc(var(--spacing-2) * 1px);
	}
	@media (max-width: 639px) {
		.wordsSection {
			gap: calc(var(--calc-sp) * var(--spacing-1));
			padding-inline-start: calc(var(--calc-sp) * var(--spacing-2));
		}
	}
</style>
