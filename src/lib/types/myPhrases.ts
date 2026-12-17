import type { SpeechLang } from '#lib/constants/speechLangs';
import type { Phrase } from '#lib/types/database';

export type MyPhraseCategorySummary = {
	id: string;
	title: string;
	speechLang: SpeechLang;
};

export type MyPhraseCategoryView = {
	id: string;
	title: string;
	speechLang: SpeechLang;
	phrases: Phrase[];
};
