<script lang="ts">
	let {
		canInsert,
		canMoveUp,
		canMoveDown,
		canRemove,
		onInsertAbove,
		onInsertBelow,
		onMoveUp,
		onMoveDown,
		onRemove,
		onClose,
		align = 'right'
	}: {
		canInsert: boolean;
		canMoveUp: boolean;
		canMoveDown: boolean;
		canRemove: boolean;
		onInsertAbove: () => void;
		onInsertBelow: () => void;
		onMoveUp: () => void;
		onMoveDown: () => void;
		onRemove: () => void;
		onClose: () => void;
		align?: 'left' | 'right';
	} = $props();

	function handle(action: () => void) {
		action();
		onClose();
	}
</script>

<div class="fieldMenu" data-align={align} role="menu">
	<button type="button" disabled={!canInsert} onclick={() => handle(onInsertAbove)}>
		<span>↑</span>上に追加
	</button>
	<button type="button" disabled={!canInsert} onclick={() => handle(onInsertBelow)}>
		<span>↓</span>下に追加
	</button>
	<hr />
	<button type="button" disabled={!canMoveUp} onclick={() => handle(onMoveUp)}>
		<span>▲</span>上に移動
	</button>
	<button type="button" disabled={!canMoveDown} onclick={() => handle(onMoveDown)}>
		<span>▼</span>下に移動
	</button>
	<hr />
	<button type="button" disabled={!canRemove} onclick={() => handle(onRemove)}>
		<span>×</span>削除
	</button>
</div>

<style>
	.fieldMenu {
		background-color: var(--color-white);
		border-radius: calc(var(--border-radius) * 1px);
		box-shadow: 0 0 0 1px var(--color-gray);
		cursor: default;
		display: grid;
		left: auto;
		min-width: min(280px, calc(100vw - 48px));
		padding: calc(var(--spacing-1) * 1px) 0;
		position: absolute;
		right: 0;
		top: calc(100% + var(--spacing-1) * 1px);
		z-index: var(--z-dropdown);
		&[data-align='left'] {
			left: 0;
			right: auto;
		}
	}
	.fieldMenu button {
		align-items: center;
		background-color: transparent;
		color: var(--color-primary);
		cursor: pointer;
		display: grid;
		font-size: calc(var(--font-size-2) * 1px);
		font-weight: 700;
		gap: calc(var(--spacing-2) * 1px);
		grid-template-columns: 32px 1fr;
		min-height: 48px;
		padding: calc(var(--spacing-1) * 1px) calc(var(--spacing-3) * 1px);
		text-align: left;
	}
	.fieldMenu button:hover {
		background-color: var(--color-input-10);
	}
	.fieldMenu button:disabled {
		color: color-mix(in srgb, var(--color-primary) 35%, var(--color-white));
		cursor: not-allowed;
	}
	.fieldMenu button:disabled:hover {
		background-color: transparent;
	}
	.fieldMenu span {
		color: currentcolor;
		font-size: calc(var(--font-size-3) * 1px);
		line-height: 1;
		text-align: center;
	}
	.fieldMenu hr {
		border: 0;
		border-top: 1px solid color-mix(in srgb, var(--color-primary) 12%, var(--color-white));
		margin: calc(var(--spacing-1) * 1px) 0;
	}
</style>
