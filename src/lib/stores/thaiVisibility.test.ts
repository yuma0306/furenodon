import { describe, expect, it } from 'vitest';
import { createThaiVisibility } from '#lib/stores/thaiVisibility.svelte';

describe('createThaiVisibility', () => {
	it('初期値はすべて false で、各トグルで反転する', () => {
		const state = createThaiVisibility();

		expect(state.hideThai).toBe(false);
		expect(state.hideEnglish).toBe(false);
		expect(state.hideMeaning).toBe(false);

		state.toggleHideThai();
		state.toggleHideEnglish();
		state.toggleHideMeaning();

		expect(state.hideThai).toBe(true);
		expect(state.hideEnglish).toBe(true);
		expect(state.hideMeaning).toBe(true);

		state.toggleHideThai();
		expect(state.hideThai).toBe(false);
	});
});
