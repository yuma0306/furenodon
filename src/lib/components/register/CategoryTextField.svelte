<script lang="ts">
	import type { Snippet } from 'svelte';
	import InputText from '#lib/components/InputText.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';

	let {
		id,
		label,
		inputLabel,
		placeholder = '',
		value = $bindable(''),
		errorMessage = '',
		labelAction
	}: {
		id: string;
		label?: string;
		inputLabel: string;
		placeholder?: string;
		value?: string;
		errorMessage?: string;
		labelAction?: Snippet;
	} = $props();
</script>

<Stack size={1} variant="div">
	{#if label || labelAction}
		<div class="labelRow">
			{#if label}
				<label for={id}>
					<Typography size={2} variant="span" color="primary" weight="bold" align="left">
						{label}
					</Typography>
				</label>
			{/if}
			{@render labelAction?.()}
		</div>
	{/if}
	<InputText bind:value placeholder={placeholder || inputLabel} />
	{#if errorMessage}
		<Typography size={1} variant="p" color="secondary" weight="bold" align="left">
			{errorMessage}
		</Typography>
	{/if}
</Stack>

<style>
	.labelRow {
		align-items: center;
		display: flex;
		gap: calc(var(--spacing-2) * 1px);
		justify-content: space-between;
		overflow: visible;
		width: 100%;
	}
</style>
