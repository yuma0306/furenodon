import { requireMyPhraseCategory } from '#lib/functions/myPhrases';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals: { supabase, safeGetSession } }) => {
	const { user } = await safeGetSession();
	const category = await requireMyPhraseCategory(supabase, user?.id ?? null, params.id);
	return { category };
};
