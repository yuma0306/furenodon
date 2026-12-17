<script lang="ts">
	import { defaultSpeechLang } from '#lib/constants/speechLangs';
	import SoundIcon from '#lib/components/Icon/SoundIcon.svelte';

	let {
		text,
		lang = defaultSpeechLang
	}: {
		text?: string | null;
		lang?: string;
	} = $props();

	let isSpeaking = $state(false);

	function speak() {
		if (isSpeaking || !text || typeof speechSynthesis === 'undefined') return;
		isSpeaking = true;
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.lang = lang;
		utterance.onend = () => {
			isSpeaking = false;
		};
		utterance.onerror = () => {
			isSpeaking = false;
		};
		speechSynthesis.speak(utterance);
	}
</script>

{#if text}
	<button
		type="button"
		class="button"
		aria-label="音声を再生"
		title="音声を再生"
		onclick={speak}
		disabled={isSpeaking}
	>
		<SoundIcon />
	</button>
{/if}

<style>
	.button {
		background-color: var(--color-primary-10);
		border: 1px solid var(--color-primary);
		display: grid;
		line-height: 1;
		place-content: center;
		@media (hover: hover) {
			&:hover {
				opacity: var(--opacity);
			}
		}
		&:active {
			opacity: var(--opacity);
		}
		&:disabled {
			cursor: not-allowed;
			opacity: var(--opacity);
		}
	}
	@media (min-width: 640px) {
		.button {
			border-radius: calc(var(--border-radius) * 1px);
			cursor: pointer;
			padding: calc(var(--spacing-1) * 1px);
		}
	}
	@media (max-width: 639px) {
		.button {
			border-radius: calc(var(--calc-sp) * var(--border-radius));
			padding: calc(var(--calc-sp) * var(--spacing-1));
		}
	}
</style>
