import { describe, expect, it } from 'vitest';
import { isMissingPhraseNoteColumn } from '#lib/functions/isMissingPhraseNoteColumn';
import { isMissingSpeechLangColumn } from '#lib/functions/isMissingSpeechLangColumn';

describe('isMissingPhraseNoteColumn', () => {
	it('エラーメッセージに note が含まれる場合のみ true を返す', () => {
		expect(isMissingPhraseNoteColumn({ message: 'column my_phrases.note does not exist' })).toBe(
			true
		);
		expect(isMissingPhraseNoteColumn({ message: 'permission denied' })).toBe(false);
		expect(isMissingPhraseNoteColumn(null)).toBe(false);
	});
});

describe('isMissingSpeechLangColumn', () => {
	it('エラーメッセージに speech_lang が含まれる場合のみ true を返す', () => {
		expect(
			isMissingSpeechLangColumn({ message: 'column my_categories.speech_lang does not exist' })
		).toBe(true);
		expect(isMissingSpeechLangColumn({ message: 'permission denied' })).toBe(false);
		expect(isMissingSpeechLangColumn(null)).toBe(false);
	});
});
