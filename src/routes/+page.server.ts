import { getMyPhraseCategorySummaries } from '#lib/functions/myPhrases';
import { getPhraseCollectionSummaries } from '#lib/functions/phraseCollections';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { supabase, safeGetSession } }) => {
	const { user } = await safeGetSession();
	const [phraseCollections, myPhraseCategories] = await Promise.all([
		Promise.resolve(getPhraseCollectionSummaries()),
		getMyPhraseCategorySummaries(supabase, user?.id ?? null)
	]);

	return {
		phraseCollections,
		myPhraseCategories
	};
};
