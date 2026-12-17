<script lang="ts">
	import type { Phrase } from '#lib/types/database';
	import CopyButton from '#lib/components/CopyButton.svelte';
	import FlexColumn from '#lib/components/FlexColumn.svelte';
	import ListItem from '#lib/components/ListItem.svelte';
	import MaskedThaiText from '#lib/components/MaskedThaiText.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import VoiceButton from '#lib/components/VoiceButton.svelte';

	type Word = NonNullable<Phrase['words']>[number];

	let {
		word,
		hideThai,
		hideEnglish,
		hideMeaning,
		showThai = true,
		showEnglish = true,
		voiceLang
	}: {
		word: Word;
		hideThai: boolean;
		hideEnglish: boolean;
		hideMeaning: boolean;
		showThai?: boolean;
		showEnglish?: boolean;
		voiceLang: string;
	} = $props();
</script>

<ListItem symbol="none">
	<Stack size={1} variant="div">
		{#if showThai && word.word}
			<FlexColumn gap={1} variant="div" alignItems="center" justifyContent="start">
				<MaskedThaiText hidden={hideThai}>
					<Typography size={2} variant="span" color="primary" weight="normal" align="left">
						{word.word}
					</Typography>
				</MaskedThaiText>
				<VoiceButton text={word.word} lang={voiceLang} />
				<CopyButton text={word.word} />
			</FlexColumn>
		{/if}
		{#if showEnglish && word.english}
			<FlexColumn gap={1} variant="div" alignItems="center" justifyContent="start">
				<MaskedThaiText hidden={hideEnglish}>
					<Typography size={2} variant="span" color="primary" weight="normal" align="left">
						{word.english}
					</Typography>
				</MaskedThaiText>
				<VoiceButton text={word.english} lang="en-US" />
				<CopyButton text={word.english} />
			</FlexColumn>
		{/if}
		{#if word.meaning}
			<FlexColumn gap={1} variant="div" alignItems="center" justifyContent="start">
				<MaskedThaiText hidden={hideMeaning}>
					<Typography size={2} variant="span" color="dark" weight="normal" align="left">
						{word.meaning}
					</Typography>
				</MaskedThaiText>
				<CopyButton text={word.meaning} />
			</FlexColumn>
		{/if}
	</Stack>
</ListItem>
