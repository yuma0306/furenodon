<script lang="ts">
	let { value, max }: { value: number; max: number } = $props();
</script>

<progress class="progress" {value} {max}></progress>

<style>
	.progress {
		background-color: var(--color-primary-10);
		overflow: hidden;
		width: 100%;
	}
	.progress::-webkit-progress-bar {
		background-color: var(--color-primary-10);
	}
	.progress::-webkit-progress-value {
		background-color: var(--color-secondary);
		transition: width var(--transition);
	}
	.progress::-moz-progress-bar {
		background-color: var(--color-secondary);
	}

	@media (min-width: 640px) {
		.progress {
			border-radius: calc(var(--border-radius) * 1px);
			height: calc(var(--spacing-1) * 1px);
		}
	}

	@media (max-width: 639px) {
		.progress {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			height: calc(var(--calc-sp) * var(--spacing-1));
		}
	}
</style>
