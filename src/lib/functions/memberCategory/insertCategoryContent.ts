import type { SupabaseClient } from '@supabase/supabase-js';
import type { NormalizedPhrase } from '#lib/schemas/myCategory';
import type { MyPhraseSavedRow } from '#lib/types/database';

export async function insertCategoryContent(
	supabase: SupabaseClient,
	userId: string,
	categoryId: string,
	phrases: NormalizedPhrase[]
) {
	const phraseRows = phrases.map((phrase, index) => ({
		user_id: userId,
		category_id: categoryId,
		phrase: phrase.phrase,
		english: phrase.english,
		meaning: phrase.meaning,
		note: phrase.note,
		sort_order: index
	}));

	if (phraseRows.length === 0) {
		return { ok: true as const };
	}

	const { data: savedPhrases, error: phrasesError } = await supabase
		.from('my_phrases')
		.insert(phraseRows)
		.select('id,sort_order')
		.overrideTypes<MyPhraseSavedRow[], { merge: false }>();

	if (phrasesError || !savedPhrases) {
		return { ok: false as const };
	}

	const phraseIdBySortOrder = new Map(savedPhrases.map((phrase) => [phrase.sort_order, phrase.id]));
	const wordRows = phrases.flatMap((phrase, phraseIndex) => {
		const phraseId = phraseIdBySortOrder.get(phraseIndex);
		if (!phraseId) {
			return [];
		}

		return phrase.words.map((word, wordIndex) => ({
			user_id: userId,
			phrase_id: phraseId,
			word: word.word,
			english: word.english,
			meaning: word.meaning,
			sort_order: wordIndex
		}));
	});

	if (wordRows.length === 0) {
		return { ok: true as const };
	}

	const { error: wordsError } = await supabase.from('my_words').insert(wordRows);

	return { ok: !wordsError };
}
