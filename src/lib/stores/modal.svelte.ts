export type ModalOptions = {
	title: string;
	description: string;
	agreeLabel?: string;
	disagreeLabel?: string;
	onAgree: () => void | Promise<void>;
	onDisagree?: () => void;
};

class ModalStore {
	current = $state<ModalOptions | null>(null);
	isSubmitting = $state(false);

	open(options: ModalOptions) {
		this.current = options;
		this.isSubmitting = false;
	}

	close() {
		if (this.isSubmitting) return;
		this.current = null;
	}

	async agree() {
		if (!this.current || this.isSubmitting) return;
		this.isSubmitting = true;
		try {
			await this.current.onAgree();
			this.current = null;
		} finally {
			this.isSubmitting = false;
		}
	}

	disagree() {
		if (!this.current || this.isSubmitting) return;
		const handler = this.current.onDisagree;
		this.current = null;
		handler?.();
	}
}

export const modalStore = new ModalStore();
