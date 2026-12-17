<script lang="ts">
	import { untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import Button from '#lib/components/Button.svelte';
	import Crumbs from '#lib/components/Crumbs.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import ScrollToEdgeButton from '#lib/components/ScrollToEdgeButton.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import CategoryTextField from '#lib/components/register/CategoryTextField.svelte';
	import PhraseAddButton from '#lib/components/register/PhraseAddButton.svelte';
	import PhraseAddButtonWrapper from '#lib/components/register/PhraseAddButtonWrapper.svelte';
	import PhraseFieldCard from '#lib/components/register/PhraseFieldCard.svelte';
	import { maxPhrasesPerCategory } from '#lib/constants/myCategoryLimits';
	import { paths } from '#lib/constants/paths';
	import { defaultSpeechLang, type SpeechLang } from '#lib/constants/speechLangs';
	import { createId, createPhrase } from '#lib/functions/fieldFactory';
	import {
		categoryRegisterFormSchema,
		toSaveMyCategoryPayload,
		type PhraseField
	} from '#lib/schemas/myCategory';
	import { modalStore } from '#lib/stores/modal.svelte';
	import { toastStore } from '#lib/stores/toast.svelte';
	import type { SaveMyCategoryPayload, SaveMyCategoryResult } from '#lib/types/myCategory';
	import type { MenuState } from '#lib/types/myCategoryRegister';

	let {
		categoryId,
		initialContentId,
		initialTitle = '',
		initialSpeechLang = defaultSpeechLang,
		initialPhrases = [],
		saveLabel = '保存',
		onSave,
		onDelete
	}: {
		categoryId?: string;
		initialContentId?: string;
		initialTitle?: string;
		initialSpeechLang?: SpeechLang;
		initialPhrases?: PhraseField[];
		saveLabel?: string;
		onSave: (payload: SaveMyCategoryPayload) => Promise<SaveMyCategoryResult>;
		onDelete?: (categoryId: string) => Promise<SaveMyCategoryResult>;
	} = $props();

	const contentId = $derived(initialContentId ?? `category-${createId()}`);
	let title = $state(untrack(() => initialTitle));
	const speechLang = $derived(initialSpeechLang);
	let phrases = $state<PhraseField[]>(untrack(() => structuredClone(initialPhrases)));

	$effect(() => {
		title = initialTitle;
		phrases = structuredClone(initialPhrases);
	});

	let titleError = $state('');
	let openMenu = $state<MenuState>(null);
	let isSaving = $state(false);
	let isDeleting = $state(false);

	const canAddPhrase = $derived(phrases.length < maxPhrasesPerCategory);
	const crumbItems = $derived(
		categoryId
			? [
					{ text: 'マイページ', href: paths.member },
					{ text: 'フレーズ管理', href: paths.memberPhrases },
					{ text: initialTitle, href: paths.memberPhrasesDetail(categoryId) }
				]
			: [
					{ text: 'マイページ', href: paths.member },
					{ text: 'フレーズ管理', href: paths.memberPhrases },
					{ text: 'フレーズ集を作成', href: paths.memberPhrasesRegister }
				]
	);

	function toggleMenu(menu: Exclude<MenuState, null>) {
		if (openMenu?.type === menu.type && openMenu.id === menu.id) {
			openMenu = null;
			return;
		}
		openMenu = menu;
	}

	function closeMenu() {
		openMenu = null;
	}

	function addPhrase() {
		if (!canAddPhrase) return;
		phrases.push(createPhrase());
	}

	function insertPhrase(index: number) {
		if (!canAddPhrase) return;
		phrases.splice(index, 0, createPhrase());
	}

	function movePhrase(fromIndex: number, toIndex: number) {
		if (toIndex < 0 || toIndex >= phrases.length) return;
		const [moved] = phrases.splice(fromIndex, 1);
		if (moved) {
			phrases.splice(toIndex, 0, moved);
		}
	}

	function removePhrase(index: number) {
		phrases.splice(index, 1);
	}

	async function handleSave() {
		if (isSaving || isDeleting) return;
		titleError = '';

		const parsed = categoryRegisterFormSchema.safeParse({
			contentId,
			title,
			speechLang,
			phrases
		});
		if (!parsed.success) {
			if (!title.trim()) {
				titleError = 'タイトルを入力してください。';
			}
			toastStore.show('入力内容を確認してください。', 'error');
			return;
		}

		isSaving = true;
		try {
			const result = await onSave(toSaveMyCategoryPayload(parsed.data));
			if (!result.ok) {
				toastStore.show(result.message, 'error');
				return;
			}
			toastStore.show('保存しました', 'success');
			if (!categoryId) {
				await goto(paths.memberPhrases);
			}
		} catch {
			toastStore.show('保存できませんでした。', 'error');
		} finally {
			isSaving = false;
		}
	}

	function handleDeleteClick() {
		if (!categoryId || !onDelete || isDeleting || isSaving) return;
		const targetId = categoryId;
		modalStore.open({
			title: 'フレーズ集を削除しますか？',
			description: 'この操作は取り消せません。フレーズ集と含まれるフレーズがすべて削除されます。',
			agreeLabel: '削除する',
			disagreeLabel: 'キャンセル',
			onAgree: async () => {
				isDeleting = true;
				try {
					const result = await onDelete(targetId);
					if (!result.ok) {
						toastStore.show(result.message, 'error');
						return;
					}
					toastStore.show('削除しました', 'success');
					await goto(paths.memberPhrases);
				} catch {
					toastStore.show('削除できませんでした。', 'error');
				} finally {
					isDeleting = false;
				}
			}
		});
	}
</script>

<Stack size={2} variant="div">
	<Crumbs items={crumbItems} />
	<Inner>
		<Stack variant="div" size={3}>
			<form
				onsubmit={(event) => {
					event.preventDefault();
				}}
			>
				<Stack variant="div" size={2}>
					<CategoryTextField
						id="category-title"
						label="タイトル"
						inputLabel="タイトル"
						placeholder="タイトルを入力"
						bind:value={title}
						errorMessage={titleError}
					>
						{#snippet labelAction()}
							{#if categoryId && onDelete}
								<button
									type="button"
									class="deleteButton"
									disabled={isDeleting || isSaving}
									onclick={handleDeleteClick}
								>
									{isDeleting ? '削除中...' : '削除'}
								</button>
							{/if}
						{/snippet}
					</CategoryTextField>

					<Stack size={2} variant="section">
						{#if phrases.length === 0}
							<Typography size={2} variant="span" color="primary" weight="bold" align="left">
								フレーズ
							</Typography>
							<button
								class="timelineAddButton"
								type="button"
								onclick={addPhrase}
								aria-label="フレーズを追加"
							>
								<span aria-hidden="true">+</span>
							</button>
						{:else}
							<Stack size={2} variant="div">
								{#each phrases as phraseItem, phraseIndex (phraseItem.id)}
									<div class="repeaterItem">
										<PhraseFieldCard
											bind:phrase={phrases[phraseIndex]}
											{phraseIndex}
											phraseCount={phrases.length}
											{openMenu}
											onToggleMenu={toggleMenu}
											onInsertPhrase={insertPhrase}
											onMovePhrase={movePhrase}
											onRemovePhrase={removePhrase}
											onCloseMenu={closeMenu}
										/>
										{#if canAddPhrase}
											<PhraseAddButtonWrapper layer="first">
												<PhraseAddButton
													onclick={() => insertPhrase(phraseIndex + 1)}
													position="center"
													layer="first"
													isAbsolute
												/>
											</PhraseAddButtonWrapper>
										{/if}
									</div>
								{/each}
							</Stack>
						{/if}
						{#if !canAddPhrase}
							<Typography size={2} variant="p" color="gray" weight="normal" align="left">
								フレーズは最大{maxPhrasesPerCategory}件までです
							</Typography>
						{/if}
					</Stack>

					<div class="sticky">
						<div class="scrolls">
							<ScrollToEdgeButton direction="top" />
							<ScrollToEdgeButton direction="bottom" />
						</div>
						<div class="actions" data-has-view={Boolean(categoryId)}>
							<Button
								type="button"
								variant="button"
								color="secondary"
								isFloating={Boolean(categoryId)}
								marginInline={!categoryId}
								disabled={isSaving || isDeleting}
								onclick={() => void handleSave()}
							>
								{isSaving ? '保存中...' : saveLabel}
							</Button>
							{#if categoryId}
								<Button
									variant="a"
									color="secondary"
									isFloating
									marginInline={false}
									href={paths.myPhrase(categoryId)}
								>
									学習画面へ
								</Button>
							{/if}
						</div>
					</div>
				</Stack>
			</form>
		</Stack>
	</Inner>
</Stack>

<style>
	.deleteButton {
		background: none;
		border: none;
		color: var(--color-secondary);
		cursor: pointer;
		font-size: calc(var(--font-size-1) * 1px);
		font-weight: 400;
		padding: 0;
		text-decoration: underline;
	}
	.deleteButton:disabled {
		cursor: not-allowed;
		opacity: 0.65;
	}
	.repeaterItem {
		align-content: start;
		display: grid;
		@media (min-width: 640px) {
			gap: calc(var(--spacing-2) * 1px);
		}
		@media (max-width: 639px) {
			gap: calc(var(--calc-sp) * var(--spacing-2));
		}
	}
	.timelineAddButton {
		align-items: center;
		background-color: color-mix(in srgb, var(--color-input) 80%, var(--color-primary));
		border-radius: 999px;
		color: var(--color-white);
		cursor: pointer;
		display: flex;
		font-size: calc(var(--font-size-3) * 1px);
		font-weight: 700;
		height: 32px;
		justify-content: center;
		margin-left: 8px;
		position: relative;
		width: 32px;
		z-index: var(--z-local);
	}
	.timelineAddButton:hover {
		background-color: var(--color-input);
	}
	.timelineAddButton span {
		color: inherit;
		line-height: 1;
	}
	.sticky {
		display: flex;
		flex-direction: column;
		position: sticky;
		z-index: var(--z-sticky);
	}
	.scrolls {
		display: flex;
		justify-content: flex-end;
	}
	.actions[data-has-view='true'] {
		align-items: center;
		display: flex;
	}
	@media (min-width: 640px) {
		.sticky {
			bottom: calc(var(--spacing-2) * 1px);
			gap: calc(var(--spacing-1) * 1px);
		}
		.scrolls,
		.actions[data-has-view='true'] {
			gap: calc(var(--spacing-1) * 1px);
		}
	}
	@media (max-width: 639px) {
		.sticky {
			bottom: calc(var(--calc-sp) * var(--spacing-2));
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
		.scrolls,
		.actions[data-has-view='true'] {
			gap: calc(var(--calc-sp) * var(--spacing-1));
		}
	}
</style>
