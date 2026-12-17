import { resolveSpeechLang, type SpeechLang } from '#lib/constants/speechLangs';
import btsMrtAnnouncements from '#lib/data/phrases/bts-mrt-announcements.json';
import type { PhraseCollection, PhraseCollectionFile } from '#lib/types/database';

const collectionEntries: { id: string; file: PhraseCollectionFile }[] = [
	{
		id: 'bts-mrt-announcements',
		file: btsMrtAnnouncements
	}
];

export type PhraseCollectionSummary = {
	id: string;
	title: string;
	speechLang: SpeechLang;
};

export function getPhraseCollectionSummaries(): PhraseCollectionSummary[] {
	return collectionEntries.map(({ id, file }) => ({
		id,
		title: file.title,
		speechLang: resolveSpeechLang(file.speechLang)
	}));
}

export function getPhraseCollectionById(id: string): PhraseCollection | undefined {
	const entry = collectionEntries.find((item) => item.id === id);
	if (!entry) {
		return undefined;
	}

	const { file } = entry;
	return {
		id: entry.id,
		title: file.title,
		...(file.description !== undefined ? { description: file.description } : {}),
		...(file.speechLang !== undefined ? { speechLang: file.speechLang } : {}),
		phrases: file.phrases
	};
}
