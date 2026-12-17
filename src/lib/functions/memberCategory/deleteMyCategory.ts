import type { SupabaseClient } from '@supabase/supabase-js';
import { deleteCategoryPhrasesAndWords } from '#lib/functions/memberCategory/categoryContent';
import type { SaveMyCategoryResult } from '#lib/types/myCategory';

export async function deleteMyCategory(
	supabase: SupabaseClient,
	userId: string,
	categoryId: string
): Promise<SaveMyCategoryResult> {
	const cleared = await deleteCategoryPhrasesAndWords(supabase, userId, categoryId);
	if (!cleared.ok) {
		return { ok: false, message: '削除できませんでした。' };
	}

	const { error: categoryDeleteError } = await supabase
		.from('my_categories')
		.delete()
		.eq('id', categoryId)
		.eq('user_id', userId);

	if (categoryDeleteError) {
		return { ok: false, message: '削除できませんでした。' };
	}

	return { ok: true, contentId: categoryId };
}
