import type { SpeechLang } from '#lib/constants/speechLangs';

export type MyCategoryListItem = {
	id: string;
	title: string | null;
	slug: string | null;
	updated_at: string;
	speechLang: SpeechLang;
};

export type MyPhraseRow = {
	id: string;
	category_id: string;
	phrase: string | null;
	english: string | null;
	meaning: string | null;
	note: string | null;
	sort_order: number | null;
};

export type MyPhraseEditRow = Omit<MyPhraseRow, 'category_id'>;

export type MyWordRow = {
	id: string;
	phrase_id: string;
	word: string | null;
	english: string | null;
	meaning: string | null;
	sort_order: number | null;
};

export type ProfileRow = {
	id: string;
	email: string | null;
	name: string | null;
	created_at: string;
	updated_at: string;
};

export type MyPhraseSavedRow = {
	id: string;
	sort_order: number;
};

type Word = {
	fieldId: string;
} & Partial<Pick<MyWordRow, 'word' | 'english' | 'meaning'>>;

export type Phrase = {
	fieldId: string;
} & Partial<Pick<MyPhraseRow, 'phrase' | 'english' | 'meaning' | 'note'>> & {
		words?: Word[];
	};

export type LessonResult = {
	phrase: Phrase;
	correct: boolean;
};

export type PhraseCollectionFile = {
	title: string;
	description?: string;
	speechLang?: string;
	phrases: Phrase[];
};

export type PhraseCollection = {
	id: string;
	title: string;
	description?: string;
	speechLang?: string;
	phrases: Phrase[];
};
