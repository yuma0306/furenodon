import { describe, expect, it } from 'vitest';
import { mapMyPhraseRow } from '#lib/functions/mapMyPhraseRow';
import type { MyPhraseRow, MyWordRow } from '#lib/types/database';

describe('mapMyPhraseRow', () => {
	it('前後の空白をトリムし、空の任意項目を除外して単語リストを変換する', () => {
		const row: MyPhraseRow = {
			id: 'p1',
			category_id: 'c1',
			sort_order: 0,
			phrase: '  สวัสดี  ',
			english: '   ',
			meaning: ' こんにちは ',
			note: ''
		};

		const words: MyWordRow[] = [
			{
				id: 'w1',
				phrase_id: 'p1',
				sort_order: 0,
				word: ' สวัสดี ',
				english: ' hello ',
				meaning: ''
			}
		];

		expect(mapMyPhraseRow(row, words)).toEqual({
			fieldId: 'p1',
			phrase: 'สวัสดี',
			meaning: 'こんにちは',
			words: [
				{
					fieldId: 'w1',
					word: 'สวัสดี',
					english: 'hello'
				}
			]
		});
	});
});
