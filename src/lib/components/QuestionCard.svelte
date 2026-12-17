<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import CopyButton from '#lib/components/CopyButton.svelte';
	import FlexColumn from '#lib/components/FlexColumn.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import ToggleDiffButton from '#lib/components/ToggleDiffButton.svelte';
	import ToggleRevealButton from '#lib/components/ToggleRevealButton.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import VoiceButton from '#lib/components/VoiceButton.svelte';

	let {
		meaning,
		phrase,
		showAnswer,
		showDiff,
		speechLang,
		onShowAnswerChange,
		onShowDiffChange
	}: {
		meaning?: string | null;
		phrase?: string | null;
		showAnswer: boolean;
		showDiff: boolean;
		speechLang: string;
		onShowAnswerChange: (value: boolean) => void;
		onShowDiffChange: (value: boolean) => void;
	} = $props();
</script>

<Card variant="div" borderColor="gray" hasBorderLeft={false}>
	<Stack size={2} variant="div">
		<Stack size={1} variant="div">
			<Typography size={2} variant="p" color="dark" weight="normal" align="center">
				{meaning ?? ''}
			</Typography>
		</Stack>
		<FlexColumn gap={1} variant="div" alignItems="stretch" justifyContent="center">
			<VoiceButton text={phrase} lang={speechLang} />
			<ToggleRevealButton
				label="答えを表示"
				expanded={showAnswer}
				showLabel={false}
				onclick={() => onShowAnswerChange(!showAnswer)}
			/>
			<ToggleDiffButton expanded={showDiff} onclick={() => onShowDiffChange(!showDiff)} />
		</FlexColumn>
		{#if showAnswer}
			<FlexColumn gap={1} variant="div" alignItems="center" justifyContent="center">
				<Typography size={3} variant="p" color="primary" weight="bold" align="left">
					{phrase ?? ''}
				</Typography>
				<CopyButton text={phrase} />
			</FlexColumn>
		{/if}
	</Stack>
</Card>
