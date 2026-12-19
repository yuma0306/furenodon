import { describe, expect, it } from 'vitest';
import { diffCategoryContent } from '#lib/functions/categoryContentDiff';
import type { NormalizedPhrase } from '#lib/schemas/myCategory';
import type { MyPhraseRow, MyWordRow } from '#lib/types/database';

describe('diffCategoryContent', () => {
	it('新規追加・更新・削除・変更なしのフレーズと単語の差分を正しく抽出する', () => {
		const phraseRows: MyPhraseRow[] = [
			{
				id: 'p-keep',
				category_id: 'c1',
				phrase: 'สวัสดี',
				english: 'Hello',
				meaning: 'こんにちは',
				note: '',
				sort_order: 0
			},
			{
				id: 'p-update',
				category_id: 'c1',
				phrase: 'ขอบคุณ',
				english: 'Thank you',
				meaning: 'ありがとう',
				note: '',
				sort_order: 1
			},
			{
				id: 'p-delete',
				category_id: 'c1',
				phrase: 'ลาก่อน',
				english: 'Goodbye',
				meaning: 'さようなら',
				note: '',
				sort_order: 2
			}
		];

		const wordRows: MyWordRow[] = [
			{
				id: 'w-keep',
				phrase_id: 'p-keep',
				word: 'สวัสดี',
				english: 'hello',
				meaning: 'こんにちは',
				sort_order: 0
			},
			{
				id: 'w-delete-with-phrase',
				phrase_id: 'p-delete',
				word: 'ลา',
				english: 'leave',
				meaning: '別れる',
				sort_order: 0
			}
		];

		const submitted: NormalizedPhrase[] = [
			{
				fieldId: 'p-keep',
				phrase: 'สวัสดี',
				english: 'Hello',
				meaning: 'こんにちは',
				note: '',
				words: [
					{
						fieldId: 'w-keep',
						word: 'สวัสดี',
						english: 'hello',
						meaning: 'こんにちは'
					}
				]
			},
			{
				fieldId: 'p-update',
				phrase: 'ขอบคุณมาก',
				english: 'Thank you very much',
				meaning: 'どうもありがとう',
				note: '丁寧表現',
				words: [
					{
						fieldId: 'w-new',
						word: 'มาก',
						english: 'very',
						meaning: 'とても'
					}
				]
			},
			{
				fieldId: 'p-new',
				phrase: 'ใช่',
				english: 'Yes',
				meaning: 'はい',
				note: '',
				words: [
					{
						fieldId: 'w-in-new-phrase',
						word: 'ใช่',
						english: 'yes',
						meaning: 'はい'
					}
				]
			}
		];

		const diff = diffCategoryContent(phraseRows, wordRows, submitted);

		expect(diff.phraseIdsToDelete).toEqual(['p-delete']);
		expect(diff.wordIdsToDelete).toEqual(['w-delete-with-phrase']);
		expect(diff.phrasesToUpdate).toEqual([
			{
				fieldId: 'p-update',
				phrase: 'ขอบคุณมาก',
				english: 'Thank you very much',
				meaning: 'どうもありがとう',
				note: '丁寧表現',
				sortOrder: 1
			}
		]);
		expect(diff.phrasesToInsert).toEqual([
			{
				fieldId: 'p-new',
				phrase: 'ใช่',
				english: 'Yes',
				meaning: 'はい',
				note: '',
				sortOrder: 2
			}
		]);
		expect(diff.wordsToInsert).toEqual([
			{
				phraseFieldId: 'p-update',
				word: 'มาก',
				english: 'very',
				meaning: 'とても',
				sortOrder: 0
			},
			{
				phraseFieldId: 'p-new',
				word: 'ใช่',
				english: 'yes',
				meaning: 'はい',
				sortOrder: 0
			}
		]);
		expect(diff.wordsToUpdate).toEqual([]);
	});

	it('並び順だけが変わったフレーズと単語を更新対象に含める', () => {
		const phraseRows: MyPhraseRow[] = [
			{
				id: 'p1',
				category_id: 'c1',
				phrase: 'หนึ่ง',
				english: 'one',
				meaning: '1',
				note: '',
				sort_order: 0
			},
			{
				id: 'p2',
				category_id: 'c1',
				phrase: 'สอง',
				english: 'two',
				meaning: '2',
				note: '',
				sort_order: 1
			}
		];

		const wordRows: MyWordRow[] = [
			{
				id: 'w1',
				phrase_id: 'p1',
				word: 'หนึ่ง',
				english: 'one',
				meaning: '1',
				sort_order: 1
			}
		];

		const submitted: NormalizedPhrase[] = [
			{
				fieldId: 'p2',
				phrase: 'สอง',
				english: 'two',
				meaning: '2',
				note: '',
				words: []
			},
			{
				fieldId: 'p1',
				phrase: 'หนึ่ง',
				english: 'one',
				meaning: '1',
				note: '',
				words: [
					{
						fieldId: 'w1',
						word: 'หนึ่ง',
						english: 'one',
						meaning: '1'
					}
				]
			}
		];

		const diff = diffCategoryContent(phraseRows, wordRows, submitted);

		expect(diff.phrasesToUpdate.map((p) => [p.fieldId, p.sortOrder])).toEqual([
			['p2', 0],
			['p1', 1]
		]);
		expect(diff.wordsToUpdate.map((w) => [w.id, w.sortOrder])).toEqual([['w1', 0]]);
	});
});
