import { z } from 'zod';
import {
	maxPhraseNoteLength,
	maxPhrasesPerCategory,
	maxWordsPerPhrase
} from '#lib/constants/myCategoryLimits';
import { speechLangOptions, type SpeechLang } from '#lib/constants/speechLangs';

const contentIdPattern = /^[a-zA-Z0-9_-]+$/;
const trimmedString = z.string().trim();

const speechLangSchema = z.enum(
	speechLangOptions.map((option) => option.value) as [SpeechLang, ...SpeechLang[]]
);

const wordPayloadSchema = z.object({
	fieldId: trimmedString.min(1),
	word: trimmedString,
	english: trimmedString,
	meaning: trimmedString
});

const phrasePayloadSchema = z.object({
	fieldId: trimmedString.min(1),
	phrase: trimmedString,
	english: trimmedString,
	meaning: trimmedString,
	note: trimmedString.max(maxPhraseNoteLength),
	words: z.array(wordPayloadSchema).max(maxWordsPerPhrase)
});

type PhraseContent = {
	phrase?: string | null;
	english?: string | null;
	meaning?: string | null;
	words?: { word?: string | null; english?: string | null; meaning?: string | null }[];
};

export function isFilledPhrase({ phrase, english, meaning, words }: PhraseContent): boolean {
	if (phrase?.trim() || english?.trim() || meaning?.trim()) {
		return true;
	}
	return (words ?? []).some((word) =>
		Boolean(word.word?.trim() || word.english?.trim() || word.meaning?.trim())
	);
}

const saveMyCategorySchema = z.object({
	contentId: trimmedString.min(1).regex(contentIdPattern),
	title: trimmedString.min(1),
	speechLang: speechLangSchema,
	phrases: z.array(phrasePayloadSchema).max(maxPhrasesPerCategory)
});

const wordFormFieldSchema = z.object({
	id: trimmedString.min(1),
	word: trimmedString,
	english: trimmedString,
	meaning: trimmedString
});

const phraseFormFieldSchema = z.object({
	id: trimmedString.min(1),
	phrase: trimmedString,
	english: trimmedString,
	meaning: trimmedString,
	note: trimmedString.max(maxPhraseNoteLength),
	words: z.array(wordFormFieldSchema).max(maxWordsPerPhrase)
});

export const categoryRegisterFormSchema = z.object({
	contentId: trimmedString.min(1).regex(contentIdPattern),
	title: trimmedString.min(1),
	speechLang: speechLangSchema,
	phrases: z.array(phraseFormFieldSchema).max(maxPhrasesPerCategory)
});

export type SaveMyCategoryInput = z.infer<typeof saveMyCategorySchema>;
export type NormalizedPhrase = z.infer<typeof phrasePayloadSchema>;
export type CategoryRegisterFormValues = z.infer<typeof categoryRegisterFormSchema>;
export type PhraseField = CategoryRegisterFormValues['phrases'][number];
export type WordField = PhraseField['words'][number];

export function toSaveMyCategoryPayload(values: CategoryRegisterFormValues): SaveMyCategoryInput {
	return saveMyCategorySchema.parse({
		contentId: values.contentId,
		title: values.title,
		speechLang: values.speechLang,
		phrases: values.phrases.filter(isFilledPhrase).map((phrase) => ({
			fieldId: phrase.id,
			phrase: phrase.phrase,
			english: phrase.english,
			meaning: phrase.meaning,
			note: phrase.note,
			words: phrase.words.map((word) => ({
				fieldId: word.id,
				word: word.word,
				english: word.english,
				meaning: word.meaning
			}))
		}))
	});
}

export function parseSaveMyCategoryInput(
	contentId: string,
	title: string,
	speechLang: string,
	phrases: unknown
) {
	const result = saveMyCategorySchema.safeParse({ contentId, title, speechLang, phrases });
	if (!result.success) {
		return { ok: false as const, message: '入力内容を確認してください。' };
	}
	return {
		ok: true as const,
		normalizedContentId: result.data.contentId,
		normalizedTitle: result.data.title,
		normalizedSpeechLang: result.data.speechLang,
		normalizedPhrases: result.data.phrases.filter(isFilledPhrase)
	};
}
