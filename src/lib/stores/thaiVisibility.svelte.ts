export function createThaiVisibility() {
	let hideThai = $state(false);
	let hideEnglish = $state(false);
	let hideMeaning = $state(false);

	return {
		get hideThai() {
			return hideThai;
		},
		get hideEnglish() {
			return hideEnglish;
		},
		get hideMeaning() {
			return hideMeaning;
		},
		toggleHideThai() {
			hideThai = !hideThai;
		},
		toggleHideEnglish() {
			hideEnglish = !hideEnglish;
		},
		toggleHideMeaning() {
			hideMeaning = !hideMeaning;
		}
	};
}
