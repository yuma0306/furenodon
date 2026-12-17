<script lang="ts">
	import PhraseLessonCheckbox from '#lib/components/PhraseLessonCheckbox.svelte';
	import Typography from '#lib/components/Typography.svelte';

	let {
		allSelected,
		onAllSelectedChange,
		showThai = true,
		onShowThaiChange,
		showEnglish = true,
		onShowEnglishChange
	}: {
		allSelected: boolean;
		onAllSelectedChange: (checked: boolean) => void;
		showThai?: boolean;
		onShowThaiChange?: (checked: boolean) => void;
		showEnglish?: boolean;
		onShowEnglishChange?: (checked: boolean) => void;
	} = $props();

	const hasLanguageToggles = $derived(Boolean(onShowThaiChange || onShowEnglishChange));
</script>

<div class="toolbar">
	<PhraseLessonCheckbox checked={allSelected} onchange={onAllSelectedChange}>
		<Typography size={2} variant="span" color="primary" weight="bold" align="left">
			すべて選択
		</Typography>
	</PhraseLessonCheckbox>
	{#if hasLanguageToggles}
		<div class="languageToggles">
			{#if onShowThaiChange}
				<PhraseLessonCheckbox checked={showThai} onchange={onShowThaiChange}>
					<Typography size={2} variant="span" color="primary" weight="bold" align="left">
						TH
					</Typography>
				</PhraseLessonCheckbox>
			{/if}
			{#if onShowEnglishChange}
				<PhraseLessonCheckbox checked={showEnglish} onchange={onShowEnglishChange}>
					<Typography size={2} variant="span" color="primary" weight="bold" align="left">
						EN
					</Typography>
				</PhraseLessonCheckbox>
			{/if}
		</div>
	{/if}
</div>

<style>
	.toolbar {
		align-items: center;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		width: 100%;
		@media (min-width: 640px) {
			gap: calc(var(--spacing-2) * 1px);
		}
		@media (max-width: 639px) {
			gap: calc(var(--calc-sp) * var(--spacing-2));
		}
	}

	.languageToggles {
		align-items: center;
		display: flex;
		@media (min-width: 640px) {
			gap: calc(var(--spacing-2) * 1px);
		}
		@media (max-width: 639px) {
			gap: calc(var(--calc-sp) * var(--spacing-2));
		}
	}
</style>
