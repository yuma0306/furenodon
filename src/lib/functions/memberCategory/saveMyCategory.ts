import type { SupabaseClient } from '@supabase/supabase-js';
import { insertMyCategoryRow } from '#lib/functions/memberCategory/categorySpeechLangPersist';
import { insertCategoryContent } from '#lib/functions/memberCategory/insertCategoryContent';
import { parseSaveMyCategoryInput } from '#lib/schemas/myCategory';
import type { SaveMyCategoryPayload, SaveMyCategoryResult } from '#lib/types/myCategory';

export async function saveMyCategory(
	supabase: SupabaseClient,
	userId: string,
	{ contentId, title, speechLang, phrases }: SaveMyCategoryPayload
): Promise<SaveMyCategoryResult> {
	const parsed = parseSaveMyCategoryInput(contentId, title, speechLang, phrases);
	if (!parsed.ok) {
		return parsed;
	}

	const { data: category, error: categoryError } = await insertMyCategoryRow(supabase, {
		user_id: userId,
		title: parsed.normalizedTitle,
		slug: parsed.normalizedContentId,
		speech_lang: parsed.normalizedSpeechLang
	});

	if (categoryError || !category) {
		return { ok: false, message: '保存できませんでした。' };
	}

	const result = await insertCategoryContent(
		supabase,
		userId,
		category.id as string,
		parsed.normalizedPhrases
	);

	if (!result.ok) {
		await supabase.from('my_phrases').delete().eq('category_id', category.id);
		await supabase.from('my_categories').delete().eq('id', category.id);
		return { ok: false, message: '保存できませんでした。' };
	}

	return { ok: true, contentId: parsed.normalizedContentId };
}
