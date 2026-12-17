<script lang="ts">
	import CopyIcon from '#lib/components/Icon/CopyIcon.svelte';
	import { toastStore } from '#lib/stores/toast.svelte';

	let { text }: { text?: string | null } = $props();

	async function handleCopy() {
		if (!text) return;
		try {
			await navigator.clipboard.writeText(text);
			toastStore.show('コピーしました', 'success');
		} catch {
			toastStore.show('コピーできませんでした', 'error');
		}
	}
</script>

{#if text}
	<button
		type="button"
		class="button"
		onclick={() => void handleCopy()}
		aria-label="コピー"
		title="コピー"
	>
		<CopyIcon />
	</button>
{/if}

<style>
	.button {
		background-color: var(--color-primary-10);
		border: 1px solid var(--color-primary);
		display: grid;
		line-height: 1;
		place-content: center;
		transition: opacity var(--transition);
		@media (hover: hover) {
			&:hover {
				opacity: var(--opacity);
			}
		}
	}
	@media (min-width: 640px) {
		.button {
			border-radius: calc(var(--border-radius) * 1px);
			cursor: pointer;
			padding: calc(var(--spacing-1) * 1px);
		}
	}
	@media (max-width: 639px) {
		.button {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			padding: calc(var(--calc-sp) * var(--spacing-1));
		}
	}
</style>
