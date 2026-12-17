<script lang="ts">
	import type { Phrase } from '#lib/types/database';
	import { resolveSpeechLang } from '#lib/constants/speechLangs';
	import CopyButton from '#lib/components/CopyButton.svelte';
	import FlexColumn from '#lib/components/FlexColumn.svelte';
	import MaskedThaiText from '#lib/components/MaskedThaiText.svelte';
	import PhraseWordItem from '#lib/components/PhraseWordItem.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import VoiceButton from '#lib/components/VoiceButton.svelte';

	let {
		phrase,
		hideThai = false,
		hideEnglish = false,
		hideMeaning = false,
		showThai = true,
		showEnglish = true,
		speechLang
	}: {
		phrase: Phrase;
		hideThai?: boolean;
		hideEnglish?: boolean;
		hideMeaning?: boolean;
		showThai?: boolean;
		showEnglish?: boolean;
		speechLang?: string;
	} = $props();

	const voiceLang = $derived(resolveSpeechLang(speechLang));
	const hasWords = $derived(Boolean(phrase.words && phrase.words.length > 0));
</script>

<div class="card" data-has-words={hasWords}>
	<Stack size={1} variant="dl">
		{#if showThai && phrase.phrase}
			<FlexColumn gap={1} variant="dt" alignItems="center" justifyContent="start">
				<MaskedThaiText hidden={hideThai}>
					<Typography size={4} variant="p" color="primary" weight="normal" align="left">
						{phrase.phrase}
					</Typography>
				</MaskedThaiText>
				<VoiceButton text={phrase.phrase} lang={voiceLang} />
				<CopyButton text={phrase.phrase} />
			</FlexColumn>
		{/if}
		{#if showEnglish && phrase.english}
			<FlexColumn gap={1} variant="dd" alignItems="center" justifyContent="start">
				<MaskedThaiText hidden={hideEnglish}>
					<Typography size={3} variant="p" color="primary" weight="normal" align="left">
						{phrase.english}
					</Typography>
				</MaskedThaiText>
				<VoiceButton text={phrase.english} lang="en-US" />
				<CopyButton text={phrase.english} />
			</FlexColumn>
		{/if}
		{#if phrase.meaning}
			<FlexColumn gap={1} variant="dd" alignItems="center" justifyContent="start">
				<MaskedThaiText hidden={hideMeaning}>
					<Typography size={2} variant="span" color="dark" weight="normal" align="left">
						{phrase.meaning}
					</Typography>
				</MaskedThaiText>
				<CopyButton text={phrase.meaning} />
			</FlexColumn>
		{/if}
	</Stack>
	{#if hasWords}
		<div class="footer">
			<ul class="wordList">
				{#each phrase.words ?? [] as word, index (`${word.fieldId}-${index}`)}
					<PhraseWordItem
						{word}
						{hideThai}
						{hideEnglish}
						{hideMeaning}
						{showThai}
						{showEnglish}
						{voiceLang}
					/>
				{/each}
			</ul>
		</div>
	{/if}
</div>

<style>
	.card {
		align-items: start;
		background-color: var(--color-white);
		display: grid;
		position: relative;
	}
	@media (min-width: 640px) {
		.card {
			gap: calc(var(--spacing-4) * 1px);
			&[data-has-words='true'] {
				grid-template-columns: 1fr 1fr;
				&::before {
					background-color: var(--color-gray);
					content: '';
					height: 100%;
					left: 50%;
					position: absolute;
					top: 50%;
					translate: 0 -50%;
					width: 1px;
				}
			}
		}
	}
	@media (max-width: 639px) {
		.card {
			&[data-has-words='true'] {
				gap: calc(var(--spacing-4) * var(--calc-sp));
				grid-template-rows: auto 1fr;
			}
		}
	}
	.wordList {
		display: grid;
	}

	.wordList > :global(* + *) {
		border-top: 1px dashed var(--color-gray);
	}

	.footer {
		position: relative;
	}

	@media (min-width: 640px) {
		.wordList > :global(* + *) {
			margin-top: calc(var(--spacing-2) * 1px);
			padding-top: calc(var(--spacing-2) * 1px);
		}
	}

	@media (max-width: 639px) {
		.wordList > :global(* + *) {
			margin-top: calc(var(--calc-sp) * var(--spacing-2));
			padding-top: calc(var(--calc-sp) * var(--spacing-2));
		}
		.footer {
			&::before {
				background-color: var(--color-gray);
				content: '';
				height: 1px;
				left: 0;
				position: absolute;
				top: calc(-1 * var(--spacing-2) * var(--calc-sp));
				width: 100%;
			}
		}
	}
</style>
