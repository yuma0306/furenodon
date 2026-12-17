import type { SupabaseClient } from '@supabase/supabase-js';
import type { PhraseWrite, WordWrite } from '#lib/types/categoryContentDiff';
import type { SimpleActionResult } from '#lib/types/actionResult';

export async function updatePhrases(
	supabase: SupabaseClient,
	userId: string,
	categoryId: string,
	phrases: PhraseWrite[]
): Promise<SimpleActionResult> {
	const results = await Promise.all(
		phrases.map((phrase) =>
			supabase
				.from('my_phrases')
				.update({
					phrase: phrase.phrase,
					english: phrase.english,
					meaning: phrase.meaning,
					note: phrase.note,
					sort_order: phrase.sortOrder
				})
				.eq('id', phrase.fieldId)
				.eq('user_id', userId)
				.eq('category_id', categoryId)
		)
	);

	return { ok: results.every((result) => !result.error) };
}

export async function updateWords(
	supabase: SupabaseClient,
	userId: string,
	words: WordWrite[]
): Promise<SimpleActionResult> {
	const results = await Promise.all(
		words.map((word) =>
			supabase
				.from('my_words')
				.update({
					word: word.word,
					english: word.english,
					meaning: word.meaning,
					sort_order: word.sortOrder
				})
				.eq('id', word.id)
				.eq('user_id', userId)
		)
	);

	return { ok: results.every((result) => !result.error) };
}
