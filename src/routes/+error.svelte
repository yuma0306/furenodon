<script lang="ts">
	import { page } from '$app/state';
	import Button from '#lib/components/Button.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { paths } from '#lib/constants/paths';
</script>

<Inner>
	<Stack size={3} variant="section">
		<Typography size={5} variant="h1" color="secondary" weight="bold" align="center">
			{page.status === 404 ? '404' : 'エラーが発生しました'}
		</Typography>
		<Typography size={2} variant="p" color="dark" weight="normal" align="center">
			{page.status === 404
				? 'お探しのページは見つかりませんでした。'
				: page.error?.message || '問題が発生しました。時間をおいて再度お試しください。'}
		</Typography>
		<Button variant="a" color="secondary" href={paths.home}>ホームへ戻る</Button>
	</Stack>
</Inner>
