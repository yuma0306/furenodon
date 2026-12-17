import type { MyPhraseRow, MyWordRow, Phrase } from '#lib/types/database';

export function mapMyPhraseRow(phrase: MyPhraseRow, words: MyWordRow[]): Phrase {
	const mapped: Phrase = { fieldId: phrase.id };
	const text = phrase.phrase?.trim();
	const english = phrase.english?.trim();
	const meaning = phrase.meaning?.trim();

	if (text) {
		mapped.phrase = text;
	}

	if (english) {
		mapped.english = english;
	}

	if (meaning) {
		mapped.meaning = meaning;
	}

	const note = phrase.note?.trim();
	if (note) {
		mapped.note = note;
	}

	return {
		...mapped,
		words: words.map((word) => {
			const wordMapped: NonNullable<Phrase['words']>[number] = { fieldId: word.id };
			const wordText = word.word?.trim();
			const wordEnglish = word.english?.trim();
			const wordMeaning = word.meaning?.trim();

			if (wordText) {
				wordMapped.word = wordText;
			}

			if (wordEnglish) {
				wordMapped.english = wordEnglish;
			}

			if (wordMeaning) {
				wordMapped.meaning = wordMeaning;
			}

			return wordMapped;
		})
	};
}
