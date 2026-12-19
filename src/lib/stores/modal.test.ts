import { describe, expect, it, vi } from 'vitest';
import { createModalStore } from '#lib/stores/modal.svelte';

describe('createModalStore', () => {
	it('open でモーダルを開き、close で閉じる', () => {
		const store = createModalStore();
		store.open({
			title: '確認',
			description: '削除しますか？',
			onAgree: () => {}
		});

		expect(store.current?.title).toBe('確認');
		expect(store.isSubmitting).toBe(false);

		store.close();
		expect(store.current).toBeNull();
	});

	it('agree で onAgree を実行し、完了後にモーダルを閉じる', async () => {
		const store = createModalStore();
		const onAgree = vi.fn().mockResolvedValue(undefined);
		store.open({
			title: '確認',
			description: '実行しますか？',
			onAgree
		});

		await store.agree();

		expect(onAgree).toHaveBeenCalledTimes(1);
		expect(store.current).toBeNull();
		expect(store.isSubmitting).toBe(false);
	});

	it('disagree で onDisagree を呼んでモーダルを閉じる', () => {
		const store = createModalStore();
		const onDisagree = vi.fn();
		store.open({
			title: '確認',
			description: 'キャンセルしますか？',
			onAgree: () => {},
			onDisagree
		});

		store.disagree();

		expect(onDisagree).toHaveBeenCalledTimes(1);
		expect(store.current).toBeNull();
	});
});
