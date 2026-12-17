import {
	getLessonTargetText,
	isLessonInputMatch,
	orderItemsByIndices,
	pickRandomItems,
	splitLessonTarget,
	type LessonMode
} from '#lib/functions/lesson';
import { loadLessonIndices, type LessonScope } from '#lib/functions/lessonSession';
import type { LessonResult, Phrase } from '#lib/types/database';

function replaceResultAt(prev: LessonResult[], index: number, result: LessonResult) {
	const next = [...prev];
	next[index] = result;
	return next;
}

function previousAnswer(
	phrase: Phrase | undefined,
	result: LessonResult | undefined,
	mode: LessonMode
) {
	const core = splitLessonTarget(phrase, mode).core;
	return {
		isCorrect: result?.correct ?? false,
		userInput: result?.correct ? core : ''
	};
}

function loadLessonPhrases(
	scope: LessonScope,
	lessonId: string,
	allPhrases: Phrase[],
	mode: LessonMode
) {
	const indices = loadLessonIndices(scope, lessonId);
	const hasTarget = (phrase: Phrase) => Boolean(getLessonTargetText(phrase, mode).trim());

	if (indices && indices.length > 0) {
		return orderItemsByIndices(allPhrases, indices).filter(hasTarget);
	}
	return pickRandomItems(allPhrases.filter(hasTarget));
}

export function createPhraseLesson(
	scope: LessonScope,
	lessonId: string,
	allPhrases: Phrase[],
	mode: LessonMode = 'th'
) {
	let phrases = $state<Phrase[]>([]);
	let currentIndex = $state(0);
	let userInput = $state('');
	let results = $state<LessonResult[]>([]);
	let isCorrect = $state(false);
	let showAnswer = $state(false);
	let showDiff = $state(false);
	let ready = $state(false);

	function init() {
		phrases = loadLessonPhrases(scope, lessonId, allPhrases, mode);
		ready = true;
	}

	const total = $derived(phrases.length);
	const currentPhrase = $derived(phrases[currentIndex]);
	const isFinished = $derived(currentIndex >= total);
	const correctCount = $derived(results.filter((r) => r.correct).length);

	function handleUserInputChange(value: string) {
		userInput = value;
		const targetText = getLessonTargetText(currentPhrase, mode);
		if (!currentPhrase || !targetText) {
			return;
		}
		const { core } = splitLessonTarget(currentPhrase, mode);
		if (isLessonInputMatch(value, core, mode) && !isCorrect) {
			results = replaceResultAt(results, currentIndex, { phrase: currentPhrase, correct: true });
			isCorrect = true;
		}
	}

	function handleAdvance() {
		currentIndex += 1;
		userInput = '';
		isCorrect = false;
		showAnswer = false;
		showDiff = false;
	}

	function handleGoBack() {
		if (currentIndex === 0) return;
		const previousIndex = currentIndex - 1;
		const previous = previousAnswer(phrases[previousIndex], results[previousIndex], mode);
		currentIndex = previousIndex;
		isCorrect = previous.isCorrect;
		userInput = previous.userInput;
		showAnswer = false;
		showDiff = false;
	}

	function handleSkipPhrase() {
		if (!currentPhrase) return;
		results = replaceResultAt(results, currentIndex, { phrase: currentPhrase, correct: false });
		handleAdvance();
	}

	return {
		init,
		get ready() {
			return ready;
		},
		get phrases() {
			return phrases;
		},
		get total() {
			return total;
		},
		get currentIndex() {
			return currentIndex;
		},
		get currentPhrase() {
			return currentPhrase;
		},
		get isFinished() {
			return isFinished;
		},
		get correctCount() {
			return correctCount;
		},
		get userInput() {
			return userInput;
		},
		set userInput(val: string) {
			userInput = val;
		},
		get isCorrect() {
			return isCorrect;
		},
		get showAnswer() {
			return showAnswer;
		},
		set showAnswer(val: boolean) {
			showAnswer = val;
		},
		get showDiff() {
			return showDiff;
		},
		set showDiff(val: boolean) {
			showDiff = val;
		},
		get results() {
			return results;
		},
		handleUserInputChange,
		handleSkipPhrase,
		handleGoBack,
		handleAdvance
	};
}
