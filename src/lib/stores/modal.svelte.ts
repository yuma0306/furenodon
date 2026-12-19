export type ModalOptions = {
	title: string;
	description: string;
	agreeLabel?: string;
	disagreeLabel?: string;
	onAgree: () => void | Promise<void>;
	onDisagree?: () => void;
};

export function createModalStore() {
	let current = $state<ModalOptions | null>(null);
	let isSubmitting = $state(false);

	function open(options: ModalOptions) {
		current = options;
		isSubmitting = false;
	}

	function close() {
		if (isSubmitting) return;
		current = null;
	}

	async function agree() {
		if (!current || isSubmitting) return;
		isSubmitting = true;
		try {
			await current.onAgree();
			current = null;
		} finally {
			isSubmitting = false;
		}
	}

	function disagree() {
		if (!current || isSubmitting) return;
		const handler = current.onDisagree;
		current = null;
		handler?.();
	}

	return {
		get current() {
			return current;
		},
		get isSubmitting() {
			return isSubmitting;
		},
		open,
		close,
		agree,
		disagree
	};
}

export const modalStore = createModalStore();
