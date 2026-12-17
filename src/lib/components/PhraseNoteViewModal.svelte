<script lang="ts">
	let { note, onclose }: { note: string; onclose: () => void } = $props();
</script>

<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="phrase-note-title">
	<div class="dialog">
		<h2 id="phrase-note-title" class="title">メモ</h2>
		<p class="body">{note}</p>
		<div class="actions">
			<button type="button" class="closeButton" onclick={onclose}>閉じる</button>
		</div>
	</div>
</div>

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
		display: grid;
		gap: calc(var(--spacing-2) * 1px);
		max-width: 480px;
		padding: calc(var(--spacing-3) * 1px);
		width: 100%;
	}
	.title {
		color: var(--color-primary);
		font-size: calc(var(--font-size-4) * 1px);
		font-weight: 700;
		line-height: var(--line-height);
	}
	.body {
		color: var(--color-dark);
		font-size: calc(var(--font-size-2) * 1px);
		line-height: var(--line-height);
		overflow-wrap: anywhere;
		white-space: pre-wrap;
	}
	.actions {
		display: flex;
		justify-content: flex-end;
	}
	.closeButton {
		background-color: var(--color-white);
		border: 1px solid var(--color-gray);
		border-radius: calc(var(--border-radius) * 1px);
		color: var(--color-primary);
		cursor: pointer;
		font-size: calc(var(--font-size-2) * 1px);
		font-weight: 700;
		padding: calc(var(--spacing-1) * 1px) calc(var(--spacing-2) * 1px);
	}
</style>
