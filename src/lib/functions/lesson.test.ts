import { describe, expect, it } from 'vitest';
import {
	allPhraseIndices,
	getLessonTargetText,
	isLessonInputMatch,
	orderItemsByIndices,
	pickRandomIndices,
	pickRandomItems,
	splitLessonTarget
} from '#lib/functions/lesson';
import type { Phrase } from '#lib/types/database';

describe('getLessonTargetText', () => {
	const phrase: Phrase = {
		fieldId: 'p1',
		phrase: 'สวัสดีครับ',
		english: 'Hello.',
		meaning: 'こんにちは'
	};

	it('th モードではタイ語フレーズを返す', () => {
		expect(getLessonTargetText(phrase, 'th')).toBe('สวัสดีครับ');
	});

	it('en モードでは英語フレーズを返す', () => {
		expect(getLessonTargetText(phrase, 'en')).toBe('Hello.');
	});

	it('phrase が undefined のときは空文字を返す', () => {
		expect(getLessonTargetText(undefined, 'th')).toBe('');
		expect(getLessonTargetText(undefined, 'en')).toBe('');
	});
});

describe('splitLessonTarget', () => {
	it('タイ語の文末パーティクルを本体とパーティクルに分割する', () => {
		expect(splitLessonTarget({ fieldId: 'p1', phrase: 'สวัสดีครับ' }, 'th')).toEqual({
			core: 'สวัสดี',
			particle: 'ครับ'
		});
		expect(splitLessonTarget({ fieldId: 'p2', phrase: 'ขอบคุณค่ะ' }, 'th')).toEqual({
			core: 'ขอบคุณ',
			particle: 'ค่ะ'
		});
	});

	it('連続するタイ語の文末パーティクルを分割する', () => {
		expect(splitLessonTarget({ fieldId: 'p3', phrase: 'ไม่เป็นไรนะคะ' }, 'th')).toEqual({
			core: 'ไม่เป็นไร',
			particle: 'นะคะ'
		});
	});

	it('パーティクルのみのタイ語フレーズは本体として扱う', () => {
		expect(splitLessonTarget({ fieldId: 'p4', phrase: 'ครับ' }, 'th')).toEqual({
			core: 'ครับ',
			particle: ''
		});
	});

	it('英語の末尾の句読点（. や ?）を分割する', () => {
		expect(splitLessonTarget({ fieldId: 'p5', english: 'How are you?' }, 'en')).toEqual({
			core: 'How are you',
			particle: '?'
		});
		expect(splitLessonTarget({ fieldId: 'p6', english: 'Thank you.' }, 'en')).toEqual({
			core: 'Thank you',
			particle: '.'
		});
	});
});

describe('isLessonInputMatch', () => {
	it('タイ語入力を NFC 正規化して一致判定する', () => {
		const nfc = 'ได้'.normalize('NFC');
		const nfd = 'ได้'.normalize('NFD');
		expect(isLessonInputMatch(nfd, nfc, 'th')).toBe(true);
		expect(isLessonInputMatch('ไม่', nfc, 'th')).toBe(false);
	});

	it('英語入力を大文字小文字・連続空白を無視して一致判定する', () => {
		expect(isLessonInputMatch('  how   ARE you ', 'How are you', 'en')).toBe(true);
		expect(isLessonInputMatch('how are they', 'How are you', 'en')).toBe(false);
	});

	it('expectedCore が空のときは false を返す', () => {
		expect(isLessonInputMatch('', '', 'th')).toBe(false);
		expect(isLessonInputMatch('abc', '', 'en')).toBe(false);
	});
});

describe('lesson item selection helpers', () => {
	it('重複なしで最大数までランダムに抽出する', () => {
		const items = [1, 2, 3, 4, 5, 6, 7];
		const picked = pickRandomItems(items, 5);
		expect(picked).toHaveLength(5);
		expect(new Set(picked).size).toBe(5);
		for (const item of picked) {
			expect(items).toContain(item);
		}
	});

	it('indices が空のときは空配列を返す', () => {
		expect(pickRandomIndices([])).toEqual([]);
	});

	it('指定されたインデックス順に並び替え、範囲外は無視する', () => {
		expect(orderItemsByIndices(['a', 'b', 'c'], [2, 0, 99])).toEqual(['c', 'a']);
	});

	it('連番のフレーズインデックス配列を生成する', () => {
		expect(allPhraseIndices(4)).toEqual([0, 1, 2, 3]);
	});
});
