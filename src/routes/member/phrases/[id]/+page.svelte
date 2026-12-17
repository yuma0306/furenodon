<script lang="ts">
	import MyCategoryRegister from '#lib/components/register/MyCategoryRegister.svelte';
	import { paths } from '#lib/constants/paths';
	import type { SaveMyCategoryPayload, SaveMyCategoryResult } from '#lib/types/myCategory';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	async function handleSave(payload: SaveMyCategoryPayload): Promise<SaveMyCategoryResult> {
		const response = await fetch(paths.memberPhrasesDetail(data.categoryId), {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});
		return (await response.json()) as SaveMyCategoryResult;
	}

	async function handleDelete(categoryId: string): Promise<SaveMyCategoryResult> {
		const response = await fetch(paths.memberPhrasesDetail(categoryId), {
			method: 'DELETE'
		});
		return (await response.json()) as SaveMyCategoryResult;
	}
</script>

<MyCategoryRegister
	categoryId={data.categoryId}
	initialContentId={data.initialContentId}
	initialTitle={data.initialTitle}
	initialSpeechLang={data.initialSpeechLang}
	initialPhrases={data.initialPhrases}
	saveLabel="更新"
	onSave={handleSave}
	onDelete={handleDelete}
/>
