import { fetchMyCategoryList } from '#lib/functions/memberCategory/categorySpeechLang';
import { requireMemberSession } from '#lib/functions/memberSession';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { supabase, safeGetSession } }) => {
	const { user: sessionUser } = await safeGetSession();
	const { user } = await requireMemberSession(supabase, sessionUser);
	const { categories, error } = await fetchMyCategoryList(supabase, user.id);

	return {
		categories,
		errorMessage: error ? 'データを読み込めませんでした。' : null
	};
};
