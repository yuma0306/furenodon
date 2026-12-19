import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createToastStore } from '#lib/stores/toast.svelte';

describe('createToastStore', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('show でメッセージとバリアントを設定し、3秒後に自動で閉じる', () => {
		const store = createToastStore();
		store.show('保存しました', 'success');

		expect(store.message).toBe('保存しました');
		expect(store.variant).toBe('success');

		vi.advanceTimersByTime(2999);
		expect(store.message).toBe('保存しました');

		vi.advanceTimersByTime(1);
		expect(store.message).toBeNull();
	});

	it('連続して show を呼んだ場合はタイマーがリセットされる', () => {
		const store = createToastStore();
		store.show('1件目', 'success');
		vi.advanceTimersByTime(2000);

		store.show('2件目', 'error');
		expect(store.message).toBe('2件目');
		expect(store.variant).toBe('error');

		vi.advanceTimersByTime(2000);
		expect(store.message).toBe('2件目');

		vi.advanceTimersByTime(1000);
		expect(store.message).toBeNull();
	});
});
