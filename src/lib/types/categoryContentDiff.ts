export type PhraseWrite = {
	fieldId: string;
	phrase: string;
	english: string;
	meaning: string;
	note: string;
	sortOrder: number;
};

export type WordWrite = {
	id: string;
	word: string;
	english: string;
	meaning: string;
	sortOrder: number;
};

export type WordInsert = {
	phraseFieldId: string;
	word: string;
	english: string;
	meaning: string;
	sortOrder: number;
};

export type CategoryContentDiff = {
	phraseIdsToDelete: string[];
	phrasesToInsert: PhraseWrite[];
	phrasesToUpdate: PhraseWrite[];
	wordIdsToDelete: string[];
	wordsToInsert: WordInsert[];
	wordsToUpdate: WordWrite[];
};
