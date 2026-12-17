<script lang="ts">
	import { toastStore } from '#lib/stores/toast.svelte';
</script>

{#if toastStore.message}
	<div class="toast" role="status" aria-live="polite" data-variant={toastStore.variant}>
		{toastStore.message}
	</div>
{/if}

<style>
	.toast {
		background-color: var(--color-white);
		border-radius: calc(var(--border-radius) * 1px);
		color: var(--color-primary);
		font-size: calc(var(--font-size-2) * 1px);
		font-weight: 700;
		left: 50%;
		line-height: var(--line-height);
		max-width: min(400px, calc(100vw - 48px));
		padding: calc(var(--spacing-2) * 1px) calc(var(--spacing-3) * 1px);
		position: fixed;
		text-align: center;
		top: calc(var(--spacing-3) * 1px);
		transform: translateX(-50%);
		width: 100%;
		z-index: var(--z-toast);
		&[data-variant='success'] {
			background-color: var(--color-success-5);
			border: 2px solid var(--color-success);
		}
		&[data-variant='error'] {
			background-color: var(--color-error-5);
			border: calc(var(--calc-sp) * 2) solid var(--color-error);
		}
	}
</style>
