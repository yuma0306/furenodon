<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import Crumbs from '#lib/components/Crumbs.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { paths } from '#lib/constants/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Stack size={2} variant="div">
	<Crumbs items={[{ text: 'マイページ', href: paths.member }]} />
	<Inner>
		<Stack size={3} variant="section">
			<Typography size={5} variant="h1" color="secondary" weight="bold" align="center">
				マイページ
			</Typography>
			<Typography size={2} variant="p" color="dark" weight="normal" align="center">
				ようこそ、{data.displayName} さん
			</Typography>
			<Stack size={2} variant="div">
				<Button variant="a" color="secondary" href={paths.memberPhrases}>フレーズ管理</Button>
				<Button variant="a" color="secondary" href={paths.memberPhrasesRegister}>
					フレーズ集を作成
				</Button>
				<Button variant="a" color="secondary" href={paths.memberProfile}>プロフィール</Button>
				<form method="POST" action={paths.logout}>
					<Button type="submit" variant="button" color="secondary">ログアウト</Button>
				</form>
			</Stack>
		</Stack>
	</Inner>
</Stack>
