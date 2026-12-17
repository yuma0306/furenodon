import type { PhraseField, WordField } from '#lib/types/myCategoryRegister';

export const createId = () => crypto.randomUUID();

export const createWord = (): WordField => ({
	id: createId(),
	word: '',
	english: '',
	meaning: ''
});

export const createPhrase = (): PhraseField => ({
	id: createId(),
	phrase: '',
	english: '',
	meaning: '',
	note: '',
	words: []
});
