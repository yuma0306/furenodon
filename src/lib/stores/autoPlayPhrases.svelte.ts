import { resolveSpeechLang } from '#lib/constants/speechLangs';
import type { Phrase } from '#lib/types/database';

type QueueItem = {
	phraseIndex: number;
	text: string;
	lang: string;
	pauseMs: number;
};

function toQueueItems(
	phrase: Phrase,
	phraseIndex: number,
	voiceLang: string,
	showThai: boolean,
	showEnglish: boolean
): QueueItem[] {
	const thText = showThai ? phrase.phrase?.trim() : undefined;
	const enText = showEnglish ? phrase.english?.trim() : undefined;
	const items: QueueItem[] = [];

	if (thText) {
		items.push({ phraseIndex, text: thText, lang: voiceLang, pauseMs: enText ? 300 : 600 });
	}
	if (enText) {
		items.push({ phraseIndex, text: enText, lang: 'en-US', pauseMs: 600 });
	}
	return items;
}

export function createAutoPlayPhrases() {
	let playingIndex = $state<number | null>(null);
	let isPlaying = false;
	let timer: ReturnType<typeof setTimeout> | null = null;

	function stop() {
		isPlaying = false;
		if (timer !== null) {
			clearTimeout(timer);
			timer = null;
		}
		if (typeof speechSynthesis !== 'undefined') {
			speechSynthesis.cancel();
		}
		playingIndex = null;
	}

	function scheduleStep(queue: QueueItem[], stepIndex: number) {
		const item = queue[stepIndex];
		if (!isPlaying || !item) {
			stop();
			return;
		}

		playingIndex = item.phraseIndex;
		const utterance = new SpeechSynthesisUtterance(item.text);
		utterance.lang = item.lang;
		utterance.onend = () => {
			if (!isPlaying) return;
			timer = setTimeout(() => {
				scheduleStep(queue, stepIndex + 1);
			}, item.pauseMs);
		};
		utterance.onerror = stop;
		speechSynthesis.speak(utterance);
	}

	function toggle(params: {
		phrases: Phrase[];
		speechLang?: string;
		showThai?: boolean;
		showEnglish?: boolean;
	}) {
		if (isPlaying) {
			stop();
			return;
		}
		if (typeof speechSynthesis === 'undefined') return;
		const voiceLang = resolveSpeechLang(params.speechLang);
		const queue = params.phrases.flatMap((phrase, index) =>
			toQueueItems(phrase, index, voiceLang, params.showThai ?? true, params.showEnglish ?? true)
		);
		if (queue.length === 0) return;

		speechSynthesis.cancel();
		isPlaying = true;
		scheduleStep(queue, 0);
	}

	return {
		get isAutoPlaying() {
			return playingIndex !== null;
		},
		get playingIndex() {
			return playingIndex;
		},
		toggle,
		stop
	};
}
