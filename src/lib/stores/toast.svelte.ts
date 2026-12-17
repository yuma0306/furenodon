export type ToastVariant = 'success' | 'error';

class ToastStore {
	message = $state<string | null>(null);
	variant = $state<ToastVariant>('success');
	#timer: ReturnType<typeof setTimeout> | null = null;

	show(message: string, variant: ToastVariant = 'success') {
		this.message = message;
		this.variant = variant;
		if (this.#timer !== null) {
			clearTimeout(this.#timer);
		}
		this.#timer = setTimeout(() => {
			this.message = null;
			this.#timer = null;
		}, 3000);
	}
}

export const toastStore = new ToastStore();
