<script lang="ts">
	import NoteIcon from '#lib/components/Icon/NoteIcon.svelte';
	import PhraseNoteViewModal from '#lib/components/PhraseNoteViewModal.svelte';

	let { note }: { note: string } = $props();
	let isOpen = $state(false);
</script>

<button
	type="button"
	class="button"
	aria-label="メモを見る"
	title="メモを見る"
	onclick={() => {
		isOpen = true;
	}}
>
	<NoteIcon />
</button>
{#if isOpen}
	<PhraseNoteViewModal
		{note}
		onclose={() => {
			isOpen = false;
		}}
	/>
{/if}

<style>
	.button {
		align-items: center;
		background-color: transparent;
		border-radius: calc(var(--border-radius) * 1px);
		color: color-mix(in srgb, var(--color-primary) 55%, var(--color-white));
		cursor: pointer;
		display: inline-flex;
		justify-content: center;
		min-height: 32px;
		min-width: 32px;
		position: absolute;
		right: 0;
		top: 0;
		z-index: var(--z-local);
	}
</style>
