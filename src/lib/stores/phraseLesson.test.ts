import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createPhraseLesson } from '#lib/stores/phraseLesson.svelte';
import type { Phrase } from '#lib/types/database';

const samplePhrases: Phrase[] = [
	{ fieldId: 'p1', phrase: 'สวัสดีครับ', english: 'Hello.', meaning: 'こんにちは' },
	{ fieldId: 'p2', phrase: 'ขอบคุณค่ะ', english: 'Thank you.', meaning: 'ありがとう' }
];

describe('createPhraseLesson', () => {
	beforeEach(() => {
		vi.stubGlobal('sessionStorage', {
			getItem: vi.fn().mockReturnValue(JSON.stringify([0, 1])),
			setItem: vi.fn()
		});
	});

	it('init でセッションの並び順通りにフレーズを読み込み ready にする', () => {
		const lesson = createPhraseLesson('my-phrase', 'cat-1', samplePhrases, 'th');
		expect(lesson.ready).toBe(false);

		lesson.init();

		expect(lesson.ready).toBe(true);
		expect(lesson.total).toBe(2);
		expect(lesson.currentIndex).toBe(0);
		expect(lesson.currentPhrase?.fieldId).toBe('p1');
		expect(lesson.isFinished).toBe(false);
	});

	it('正解入力で isCorrect が true になり、次へ進むと入力状態がリセットされる', () => {
		const lesson = createPhraseLesson('my-phrase', 'cat-1', samplePhrases, 'th');
		lesson.init();

		lesson.handleUserInputChange('สวัสดี');

		expect(lesson.isCorrect).toBe(true);
		expect(lesson.correctCount).toBe(1);
		expect(lesson.results[0]?.correct).toBe(true);

		lesson.handleAdvance();

		expect(lesson.currentIndex).toBe(1);
		expect(lesson.userInput).toBe('');
		expect(lesson.isCorrect).toBe(false);
	});

	it('スキップと戻るで結果と前の回答状態を正しく切り替える', () => {
		const lesson = createPhraseLesson('my-phrase', 'cat-1', samplePhrases, 'th');
		lesson.init();

		lesson.handleUserInputChange('สวัสดี');
		lesson.handleAdvance();
		lesson.handleSkipPhrase();

		expect(lesson.isFinished).toBe(true);
		expect(lesson.correctCount).toBe(1);
		expect(lesson.results.map((r) => r.correct)).toEqual([true, false]);

		lesson.handleGoBack();
		expect(lesson.currentIndex).toBe(1);
		expect(lesson.isCorrect).toBe(false);
		expect(lesson.userInput).toBe('');

		lesson.handleGoBack();
		expect(lesson.currentIndex).toBe(0);
		expect(lesson.isCorrect).toBe(true);
		expect(lesson.userInput).toBe('สวัสดี');
	});
});
