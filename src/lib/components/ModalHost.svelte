<script lang="ts">
	import { modalStore } from '#lib/stores/modal.svelte';
</script>

{#if modalStore.current}
	<div
		class="overlay"
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-title"
		aria-describedby="modal-description"
	>
		<div class="dialog">
			<h2 id="modal-title" class="title">{modalStore.current.title}</h2>
			<p id="modal-description" class="description">{modalStore.current.description}</p>
			<div class="actions">
				<button
					type="button"
					class="disagreeButton"
					disabled={modalStore.isSubmitting}
					onclick={() => modalStore.disagree()}
				>
					{modalStore.current.disagreeLabel ?? 'キャンセル'}
				</button>
				<button
					type="button"
					class="agreeButton"
					disabled={modalStore.isSubmitting}
					onclick={() => void modalStore.agree()}
				>
					{modalStore.current.agreeLabel ?? 'はい'}
				</button>
			</div>
		</div>
	</div>
{/if}

<style>
	.overlay {
		align-items: center;
		background-color: color-mix(in srgb, var(--color-primary) 40%, transparent);
		display: flex;
		inset: 0;
		justify-content: center;
		padding: calc(var(--spacing-3) * 1px);
		position: fixed;
		z-index: var(--z-modal);
	}
	.dialog {
		background-color: var(--color-white);
		border-radius: calc(var(--border-radius) * 1px);
		max-width: 400px;
		padding: calc(var(--spacing-3) * 1px);
		width: 100%;
	}
	.title {
		color: var(--color-primary);
		font-size: calc(var(--font-size-4) * 1px);
		font-weight: 700;
		line-height: var(--line-height);
	}
	.description {
		color: var(--color-dark);
		font-size: calc(var(--font-size-2) * 1px);
		line-height: var(--line-height);
		margin-top: calc(var(--spacing-2) * 1px);
		white-space: pre-wrap;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: calc(var(--spacing-2) * 1px);
		justify-content: flex-end;
		margin-top: calc(var(--spacing-3) * 1px);
	}
	.agreeButton,
	.disagreeButton {
		border-radius: calc(var(--border-radius) * 1px);
		cursor: pointer;
		font-size: calc(var(--font-size-2) * 1px);
		font-weight: 700;
		padding: calc(var(--spacing-2) * 1px) calc(var(--spacing-3) * 1px);
	}
	.agreeButton {
		background-color: var(--color-secondary);
		border: 1px solid var(--color-secondary);
		color: var(--color-white);
	}
	.disagreeButton {
		background-color: var(--color-white);
		border: 1px solid var(--color-gray);
		color: var(--color-primary);
	}
	.agreeButton:disabled,
	.disagreeButton:disabled {
		cursor: not-allowed;
		opacity: 0.65;
	}
</style>
