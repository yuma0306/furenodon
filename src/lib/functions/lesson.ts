import { normalizeThaiText } from '#lib/functions/normalizeThaiText';
import type { Phrase } from '#lib/types/database';

export type LessonMode = 'th' | 'en';

export const maxLessonItems = 5;

const trailingThaiParticles = ['ครับ', 'ค่ะ', 'คะ', 'นะ'] as const;

function matchTrailingParticle(text: string) {
	const particle = trailingThaiParticles.find((item) => text.endsWith(item));
	if (!particle) {
		return null;
	}
	return {
		particle,
		remaining: text.slice(0, -particle.length).trimEnd()
	};
}

function stripTrailingParticles(
	remaining: string,
	found: readonly string[]
): { core: string; particle: string } {
	const match = matchTrailingParticle(remaining);
	if (!match) {
		return { core: remaining, particle: found.join('') };
	}
	return stripTrailingParticles(match.remaining, [match.particle, ...found]);
}

function splitTrailingThaiParticles(phrase: string | null | undefined): {
	core: string;
	particle: string;
} {
	if (!phrase) {
		return { core: '', particle: '' };
	}

	const original = normalizeThaiText(phrase.trimEnd());
	const result = stripTrailingParticles(original, []);
	if (!result.core) {
		return { core: original, particle: '' };
	}
	return result;
}

function normalizeEnglishText(text: string): string {
	return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

function splitTrailingEnglishPunctuation(phrase: string | null | undefined): {
	core: string;
	particle: string;
} {
	if (!phrase) {
		return { core: '', particle: '' };
	}

	const trimmed = phrase.trimEnd();
	const match = trimmed.match(/^(.*?)([.?]+)$/);
	if (!match) {
		return { core: trimmed, particle: '' };
	}

	const [, rawCore = '', particle = ''] = match;
	const core = rawCore.trimEnd();
	if (!core) {
		return { core: trimmed, particle: '' };
	}

	return { core, particle };
}

export function getLessonTargetText(phrase: Phrase | undefined, mode: LessonMode): string {
	if (!phrase) return '';
	return mode === 'en' ? (phrase.english ?? '') : (phrase.phrase ?? '');
}

export function splitLessonTarget(phrase: Phrase | undefined, mode: LessonMode) {
	const text = getLessonTargetText(phrase, mode);
	return mode === 'en' ? splitTrailingEnglishPunctuation(text) : splitTrailingThaiParticles(text);
}

export function isLessonInputMatch(input: string, expectedCore: string, mode: LessonMode): boolean {
	if (!expectedCore) return false;
	return mode === 'en'
		? normalizeEnglishText(input) === normalizeEnglishText(expectedCore)
		: normalizeThaiText(input) === expectedCore;
}

export const pickRandomItems = <T>(items: T[], max = maxLessonItems) => {
	return shuffle(items).slice(0, Math.min(max, items.length));
};

export const pickRandomIndices = (indices: readonly number[], max = maxLessonItems) => {
	if (indices.length === 0) {
		return [];
	}
	return shuffle(indices).slice(0, Math.min(max, indices.length));
};

export const allLessonIndices = (indices: readonly number[]) => [...indices];

export const allPhraseIndices = (phraseCount: number) =>
	Array.from({ length: phraseCount }, (_, index) => index);

export const orderItemsByIndices = <T>(items: T[], indices: number[]) => {
	return indices.reduce<T[]>((orderedItems, index) => {
		const item = items[index];
		return item === undefined ? orderedItems : [...orderedItems, item];
	}, []);
};

function shuffle<T>(array: readonly T[]) {
	return [...array]
		.map((value) => ({ value, key: Math.random() }))
		.toSorted((a, b) => a.key - b.key)
		.map(({ value }) => value);
}
