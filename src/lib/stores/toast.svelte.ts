export type ToastVariant = 'success' | 'error';

export function createToastStore() {
	let message = $state<string | null>(null);
	let variant = $state<ToastVariant>('success');
	let timer: ReturnType<typeof setTimeout> | null = null;

	function show(nextMessage: string, nextVariant: ToastVariant = 'success') {
		message = nextMessage;
		variant = nextVariant;
		if (timer !== null) {
			clearTimeout(timer);
		}
		timer = setTimeout(() => {
			message = null;
			timer = null;
		}, 3000);
	}

	return {
		get message() {
			return message;
		},
		get variant() {
			return variant;
		},
		show
	};
}

export const toastStore = createToastStore();
