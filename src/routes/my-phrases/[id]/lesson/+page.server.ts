import type { LessonMode } from '#lib/functions/lesson';
import { requireMyPhraseCategory } from '#lib/functions/myPhrases';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({
	params,
	url,
	locals: { supabase, safeGetSession }
}) => {
	const { user } = await safeGetSession();
	const category = await requireMyPhraseCategory(supabase, user?.id ?? null, params.id);
	const lessonMode: LessonMode = url.searchParams.get('lang') === 'en' ? 'en' : 'th';
	return { category, lessonMode };
};
