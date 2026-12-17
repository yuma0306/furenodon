import type { SupabaseClient } from '@supabase/supabase-js';
import { applyCategoryContentDiff } from '#lib/functions/memberCategory/applyCategoryContentDiff';
import { diffCategoryContent } from '#lib/functions/memberCategory/categoryContentDiff';
import { updateMyCategoryRow } from '#lib/functions/memberCategory/categorySpeechLangPersist';
import { fetchOwnedCategoryPhrases } from '#lib/functions/memberCategoryPhrases';
import { parseSaveMyCategoryInput } from '#lib/schemas/myCategory';
import type { SaveMyCategoryPayload, SaveMyCategoryResult } from '#lib/types/myCategory';

export async function updateMyCategory(
	supabase: SupabaseClient,
	userId: string,
	categoryId: string,
	{ contentId, title, speechLang, phrases }: SaveMyCategoryPayload
): Promise<SaveMyCategoryResult> {
	const parsed = parseSaveMyCategoryInput(contentId, title, speechLang, phrases);
	if (!parsed.ok) {
		return parsed;
	}

	const owned = await fetchOwnedCategoryPhrases(supabase, userId, categoryId);
	if (!owned) {
		return { ok: false, message: '保存できませんでした。' };
	}

	const [categoryResult, contentResult] = await Promise.all([
		updateMyCategoryRow(supabase, categoryId, userId, {
			title: parsed.normalizedTitle,
			slug: parsed.normalizedContentId,
			speech_lang: parsed.normalizedSpeechLang,
			updated_at: new Date().toISOString()
		}),
		applyCategoryContentDiff(
			supabase,
			userId,
			categoryId,
			diffCategoryContent(owned.phraseRows, owned.wordRows, parsed.normalizedPhrases)
		)
	]);

	if (categoryResult.error || !contentResult.ok) {
		return { ok: false, message: '保存できませんでした。' };
	}

	return { ok: true, contentId: parsed.normalizedContentId };
}
