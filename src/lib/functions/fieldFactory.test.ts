import { describe, expect, it } from 'vitest';
import { createPhrase, createWord } from '#lib/functions/fieldFactory';

describe('fieldFactory', () => {
	it('createWord は空のフィールドと一意な id を持つ単語オブジェクトを返す', () => {
		const first = createWord();
		const second = createWord();

		expect(first.id).toBeTruthy();
		expect(first.id).not.toBe(second.id);
		expect(first).toMatchObject({ word: '', english: '', meaning: '' });
	});

	it('createPhrase は空のフィールドと一意な id を持つフレーズオブジェクトを返す', () => {
		const first = createPhrase();
		const second = createPhrase();

		expect(first.id).toBeTruthy();
		expect(first.id).not.toBe(second.id);
		expect(first).toMatchObject({
			phrase: '',
			english: '',
			meaning: '',
			note: '',
			words: []
		});
	});
});
