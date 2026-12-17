<script lang="ts">
	import MyCategoryRegister from '#lib/components/register/MyCategoryRegister.svelte';
	import { paths } from '#lib/constants/paths';
	import type { SaveMyCategoryPayload, SaveMyCategoryResult } from '#lib/types/myCategory';

	async function handleSave(payload: SaveMyCategoryPayload): Promise<SaveMyCategoryResult> {
		const response = await fetch(paths.memberPhrasesRegister, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});
		return (await response.json()) as SaveMyCategoryResult;
	}
</script>

<MyCategoryRegister onSave={handleSave} saveLabel="作成" />
