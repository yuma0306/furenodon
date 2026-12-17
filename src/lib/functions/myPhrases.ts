import { error, redirect } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { paths } from '#lib/constants/paths';
import { fetchMyCategoryList } from '#lib/functions/memberCategory/categorySpeechLang';
import { fetchMyPhraseCategoryView } from '#lib/functions/fetchMyPhraseCategoryView';
import type { MyPhraseCategorySummary, MyPhraseCategoryView } from '#lib/types/myPhrases';

export async function getMyPhraseCategorySummaries(
	supabase: SupabaseClient,
	userId: string | null
): Promise<MyPhraseCategorySummary[] | null> {
	if (!userId) {
		return null;
	}

	const { categories, error: fetchError } = await fetchMyCategoryList(supabase, userId);

	if (fetchError || !categories) {
		return [];
	}

	return categories.map((category) => ({
		id: category.id,
		title: category.title ?? '無題',
		speechLang: category.speechLang
	}));
}

export async function requireMyPhraseCategory(
	supabase: SupabaseClient,
	userId: string | null,
	categoryId: string
): Promise<MyPhraseCategoryView> {
	if (!userId) {
		redirect(303, paths.login);
	}

	const category = await fetchMyPhraseCategoryView(supabase, userId, categoryId);

	if (!category) {
		error(404, 'ページが見つかりませんでした');
	}

	return category;
}
