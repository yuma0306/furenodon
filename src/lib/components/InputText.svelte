<script lang="ts">
	let {
		isCorrect = false,
		value = $bindable(''),
		placeholder = '',
		lang,
		disabled = false
	}: {
		isCorrect?: boolean;
		value?: string;
		placeholder?: string;
		lang?: string;
		disabled?: boolean;
	} = $props();
</script>

<input
	type="text"
	class="input"
	data-correct-input={isCorrect}
	bind:value
	{placeholder}
	{lang}
	{disabled}
/>

<style>
	.input {
		display: block;
		font-size: 16px;
		width: 100%;
		&::placeholder {
			color: var(--color-gray);
		}
		&[disabled] {
			cursor: not-allowed;
		}
	}

	@media (min-width: 640px) {
		.input {
			border: 1px solid var(--color-gray);
			border-radius: calc(var(--border-radius) * 1px);
			padding: calc(var(--spacing-1) * 1px);
			&[data-correct-input='true'] {
				box-shadow: 0 0 8px var(--color-success);
			}
		}
	}

	@media (max-width: 639px) {
		.input {
			border: calc(var(--calc-sp) * 1) solid var(--color-gray);
			border-radius: calc(var(--border-radius) * var(--calc-sp));
			padding: calc(var(--calc-sp) * var(--spacing-1));
			&[data-correct-input='true'] {
				box-shadow: 0 0 calc(var(--calc-sp) * 8) var(--color-success);
			}
		}
	}
</style>
