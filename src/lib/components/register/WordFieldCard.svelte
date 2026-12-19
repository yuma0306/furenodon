<script lang="ts">
	import Stack from '#lib/components/Stack.svelte';
	import CategoryTextField from '#lib/components/register/CategoryTextField.svelte';
	import FieldMenu from '#lib/components/register/FieldMenu.svelte';
	import { maxWordsPerPhrase } from '#lib/constants/myCategoryLimits';
	import type { MenuState, WordField } from '#lib/types/myCategoryRegister';

	let {
		word = $bindable(),
		wordIndex,
		wordCount,
		openMenu,
		onToggleMenu,
		onInsertWord,
		onMoveWord,
		onRemoveWord,
		onCloseMenu
	}: {
		word: WordField;
		wordIndex: number;
		wordCount: number;
		openMenu: MenuState;
		onToggleMenu: (menu: Exclude<MenuState, null>) => void;
		onInsertWord: (index: number) => void;
		onMoveWord: (fromIndex: number, toIndex: number) => void;
		onRemoveWord: (index: number) => void;
		onCloseMenu: () => void;
	} = $props();

	const isOpen = $derived(openMenu?.type === 'word' && openMenu.id === word.id);
</script>

<article class="wordCard">
	<div class="menuWrap" data-open={isOpen}>
		<button
			type="button"
			class="menuButton"
			aria-label="単語メニュー"
			aria-expanded={isOpen}
			onclick={() => onToggleMenu({ type: 'word', id: word.id })}
		>
			⋮
		</button>
		{#if isOpen}
			<FieldMenu
				align="left"
				canInsert={wordCount < maxWordsPerPhrase}
				canMoveUp={wordIndex > 0}
				canMoveDown={wordIndex < wordCount - 1}
				canRemove={true}
				onInsertAbove={() => onInsertWord(wordIndex)}
				onInsertBelow={() => onInsertWord(wordIndex + 1)}
				onMoveUp={() => onMoveWord(wordIndex, wordIndex - 1)}
				onMoveDown={() => onMoveWord(wordIndex, wordIndex + 1)}
				onRemove={() => onRemoveWord(wordIndex)}
				onClose={onCloseMenu}
			/>
		{/if}
	</div>
	<Stack variant="div" size={1}>
		<CategoryTextField
			id={`word-${word.id}`}
			inputLabel="タイ語"
			placeholder="タイ語"
			bind:value={word.word}
		/>
		<CategoryTextField
			id={`word-english-${word.id}`}
			inputLabel="英語"
			placeholder="英語"
			bind:value={word.english}
		/>
		<CategoryTextField
			id={`word-meaning-${word.id}`}
			inputLabel="日本語"
			placeholder="日本語"
			bind:value={word.meaning}
		/>
	</Stack>
</article>

<style>
	.wordCard {
		display: grid;
		gap: calc(var(--spacing-1) * 1px);
		position: relative;
	}
	.menuWrap {
		position: absolute;
		top: 0;
		translate: -50% 0;
		z-index: var(--z-local);
		&[data-open='true'] {
			z-index: var(--z-dropdown);
		}
	}
	.menuButton {
		align-items: center;
		background: var(--color-input-50);
		border-radius: 100dvw;
		color: var(--color-input);
		cursor: pointer;
		display: inline-flex;
		font-size: calc(var(--font-size-3) * 1px);
		height: 24px;
		justify-content: center;
		width: 24px;
	}
	@media (min-width: 640px) {
		.menuWrap {
			left: calc(var(--spacing-2) * -1px);
		}
	}
	@media (max-width: 639px) {
		.menuWrap {
			left: calc(var(--calc-sp) * var(--spacing-2) * -1);
		}
	}
</style>
