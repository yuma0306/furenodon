import { error } from '@sveltejs/kit';
import {
	fetchOwnedCategoryPhrases,
	groupWordsByPhraseId,
	mapPhraseRowsToFields
} from '#lib/functions/memberCategoryPhrases';
import { requireMemberSession } from '#lib/functions/memberSession';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals: { supabase, safeGetSession } }) => {
	const { user: sessionUser } = await safeGetSession();
	const { user } = await requireMemberSession(supabase, sessionUser);

	const owned = await fetchOwnedCategoryPhrases(supabase, user.id, params.id);
	if (!owned) {
		error(404, 'フレーズ集が見つかりませんでした');
	}

	const wordsByPhraseId = groupWordsByPhraseId(owned.wordRows);

	return {
		categoryId: owned.category.id,
		initialContentId: owned.category.slug ?? owned.category.id,
		initialTitle: owned.category.title ?? '',
		initialSpeechLang: owned.category.speechLang,
		initialPhrases: mapPhraseRowsToFields(owned.phraseRows, wordsByPhraseId)
	};
};
