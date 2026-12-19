<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import Button from '#lib/components/Button.svelte';
	import InputText from '#lib/components/InputText.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { paths } from '#lib/constants/paths';
	import { createSupabaseBrowserClient } from '#lib/functions/supabaseBrowser';
	import { getSiteUrl } from '#lib/functions/supabaseEnv';

	let { mode }: { mode: 'login' | 'signup' } = $props();

	let email = $state('');
	let password = $state('');
	let isSubmitting = $state(false);
	let errorMessage = $state('');
	let successMessage = $state('');

	const isLogin = $derived(mode === 'login');
	const title = $derived(isLogin ? 'ログイン' : '新規登録');
	const submitText = $derived(isLogin ? 'ログイン' : 'アカウント作成');
	const switchText = $derived(
		isLogin ? 'アカウントをお持ちでない方はこちら' : 'すでにアカウントをお持ちの方はこちら'
	);
	const switchHref = $derived(isLogin ? paths.signup : paths.login);
	const googleImageSrc = $derived(
		isLogin ? '/sign-in-with-google.png' : '/sign-up-with-google.png'
	);
	const googleImageAlt = $derived(isLogin ? 'Google でログイン' : 'Google で登録');

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		errorMessage = '';
		successMessage = '';
		isSubmitting = true;

		try {
			const supabase = createSupabaseBrowserClient();
			if (isLogin) {
				const { error } = await supabase.auth.signInWithPassword({
					email: email.trim(),
					password
				});
				if (error) {
					errorMessage = error.message;
					return;
				}
				await invalidateAll();
				await goto(paths.member);
				return;
			}

			const { data, error } = await supabase.auth.signUp({
				email: email.trim(),
				password,
				options: {
					emailRedirectTo: `${getSiteUrl(page.url.origin)}${paths.authCallback}`
				}
			});
			if (error) {
				errorMessage = error.message;
				return;
			}
			if (data.session) {
				await invalidateAll();
				await goto(paths.member);
				return;
			}
			successMessage = '確認メールを送信しました。メール内のリンクから登録を完了してください。';
		} catch {
			errorMessage = '通信エラーが発生しました。時間をおいて再度お試しください。';
		} finally {
			isSubmitting = false;
		}
	}

	async function handleGoogleSignIn() {
		errorMessage = '';
		successMessage = '';
		isSubmitting = true;
		try {
			const supabase = createSupabaseBrowserClient();
			const { error } = await supabase.auth.signInWithOAuth({
				provider: 'google',
				options: {
					redirectTo: `${getSiteUrl(page.url.origin)}${paths.authCallback}`
				}
			});
			if (error) {
				errorMessage = error.message;
				isSubmitting = false;
			}
		} catch {
			errorMessage = 'Google ログインの開始に失敗しました。';
			isSubmitting = false;
		}
	}
</script>

<div class="authForm">
	<Stack size={3} variant="section">
		<Typography size={5} variant="h1" color="secondary" weight="bold" align="center">
			{title}
		</Typography>
		<form onsubmit={(event) => void handleSubmit(event)}>
			<Stack size={2} variant="div">
				<Stack size={1} variant="div">
					<Typography size={2} variant="p" color="primary" weight="bold" align="left">
						メールアドレス
					</Typography>
					<InputText bind:value={email} placeholder="you@example.com" disabled={isSubmitting} />
				</Stack>
				<Stack size={1} variant="div">
					<Typography size={2} variant="p" color="primary" weight="bold" align="left">
						パスワード
					</Typography>
					<input
						type="password"
						class="passwordInput"
						bind:value={password}
						placeholder="6文字以上"
						disabled={isSubmitting}
					/>
				</Stack>
				{#if errorMessage}
					<Typography size={2} variant="p" color="secondary" weight="bold" align="center">
						{errorMessage}
					</Typography>
				{/if}
				{#if successMessage}
					<Typography size={2} variant="p" color="primary" weight="bold" align="center">
						{successMessage}
					</Typography>
				{/if}
				<Button type="submit" variant="button" color="secondary" disabled={isSubmitting}>
					{submitText}
				</Button>
			</Stack>
		</form>
		<button
			type="button"
			class="googleButton"
			onclick={() => void handleGoogleSignIn()}
			disabled={isSubmitting}
		>
			<img class="googleImage" src={googleImageSrc} alt={googleImageAlt} />
		</button>
		<a class="link" href={switchHref}>{switchText}</a>
	</Stack>
</div>

<style>
	.authForm {
		margin-inline: auto;
		width: min(100%, 480px);
	}

	.passwordInput {
		background: var(--color-white);
		border: 1px solid var(--color-gray);
		border-radius: calc(var(--border-radius) * 1px);
		display: block;
		font-size: 16px;
		padding: calc(var(--spacing-1) * 1px);
		width: 100%;
		&::placeholder {
			color: var(--color-gray);
		}
		&[disabled] {
			cursor: not-allowed;
		}
	}

	.googleButton {
		cursor: pointer;
		display: block;
		margin-inline: auto;
		transition: opacity var(--transition);
		width: min(100%, 220px);
		@media (hover: hover) {
			&:hover {
				opacity: var(--opacity);
			}
		}
		&:disabled {
			cursor: not-allowed;
			opacity: 1;
		}
	}

	.googleImage {
		display: block;
		height: auto;
		width: 100%;
	}

	.link {
		color: var(--color-secondary);
		font-weight: 700;
		text-align: center;
		text-decoration: none;
		transition: opacity var(--transition);
	}

	@media (hover: hover) {
		.link:hover {
			opacity: var(--opacity);
		}
	}

	.link:active {
		opacity: var(--opacity);
	}
</style>
