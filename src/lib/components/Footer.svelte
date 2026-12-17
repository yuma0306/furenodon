<script lang="ts">
	import { siteData } from '#lib/constants/siteData';
	import Inner from '#lib/components/Inner.svelte';
</script>

<footer class="footer">
	<Inner>
		<small class="text">&copy; {new Date().getFullYear()} {siteData.siteName}</small>
	</Inner>
</footer>

<style>
	.footer {
		background-color: var(--color-primary);
	}
	.text {
		color: var(--color-white);
		display: block;
		text-align: center;
	}

	@media (min-width: 640px) {
		.footer {
			padding: calc(var(--spacing-2) * 1px);
		}
		.text {
			font-size: calc(var(--font-size-1) * 1px);
		}
	}

	@media (max-width: 639px) {
		.footer {
			padding: calc(var(--calc-sp) * var(--spacing-2));
		}
		.text {
			font-size: calc(var(--calc-sp) * var(--font-size-1));
		}
	}
</style>
