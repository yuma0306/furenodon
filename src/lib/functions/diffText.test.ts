import { describe, expect, it } from 'vitest';
import { diffText } from '#lib/functions/diffText';

describe('diffText', () => {
	it('完全一致する場合は 1 つの equal セグメントを返す', () => {
		expect(diffText('สวัสดี', 'สวัสดี')).toEqual([{ type: 'equal', text: 'สวัสดี' }]);
	});

	it('NFC と NFD のタイ語テキストを一致として扱う', () => {
		const nfd = 'สวัสดี'.normalize('NFD');
		const nfc = 'สวัสดี'.normalize('NFC');
		expect(diffText(nfd, nfc)).toEqual([{ type: 'equal', text: nfc }]);
	});

	it('削除・挿入・一致のセグメントを正しく返す', () => {
		expect(diffText('abc', 'axc')).toEqual([
			{ type: 'equal', text: 'a' },
			{ type: 'delete', text: 'b' },
			{ type: 'insert', text: 'x' },
			{ type: 'equal', text: 'c' }
		]);
	});

	it('空入力のときは正解文字列全体を insert として返す', () => {
		expect(diffText('', 'hello')).toEqual([{ type: 'insert', text: 'hello' }]);
	});
});
