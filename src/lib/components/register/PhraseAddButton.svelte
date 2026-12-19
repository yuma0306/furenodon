<script lang="ts">
	import PlusIcon from '#lib/components/Icon/PlusIcon.svelte';

	let {
		onclick,
		position = 'start',
		layer = 'first',
		isAbsolute = false
	}: {
		onclick: () => void;
		position?: 'start' | 'center';
		layer?: 'first' | 'secound';
		isAbsolute?: boolean;
	} = $props();
</script>

<button
	type="button"
	class="button"
	data-position={position}
	data-layer={layer}
	data-is-absolute={isAbsolute}
	aria-label="フィールドを追加"
	title="追加"
	{onclick}
>
	<span class="icon" data-layer={layer} aria-hidden="true">
		<PlusIcon />
	</span>
</button>

<style>
	.button {
		aspect-ratio: 1;
		background-color: var(--color-input);
		border-radius: 100dvw;
		cursor: pointer;
		display: grid;
		font-weight: 700;
		place-content: center;
		position: relative;
		width: 24px;
		z-index: var(--z-local);
		&[data-position='center'] {
			margin-inline: auto;
		}
		&[data-is-absolute='true'] {
			left: 50%;
			position: absolute;
			top: 50%;
			translate: -50% -50%;
		}
		&[data-layer='secound'] {
			background-color: var(--color-input-50);
		}
	}

	.icon {
		align-items: center;
		color: var(--color-white);
		display: flex;
		justify-content: center;
		justify-self: center;
		position: relative;
		z-index: var(--z-local-raised);
		&[data-layer='secound'] {
			color: var(--color-input);
		}
	}

	@media (hover: hover) {
		.button {
			transition: opacity var(--transition);
			&:hover {
				opacity: var(--opacity);
			}
		}
	}
</style>
