<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import Crumbs from '#lib/components/Crumbs.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import Typography from '#lib/components/Typography.svelte';
	import { paths } from '#lib/constants/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Stack size={2} variant="div">
	<Crumbs
		items={[
			{ text: 'マイページ', href: paths.member },
			{ text: 'プロフィール', href: paths.memberProfile }
		]}
	/>
	<Inner>
		<Stack size={3} variant="section">
			<Typography size={5} variant="h1" color="secondary" weight="bold" align="center">
				プロフィール
			</Typography>
			{#if data.profileError}
				<Typography size={2} variant="p" color="secondary" weight="bold" align="center">
					プロフィール情報を読み込めませんでした。
				</Typography>
			{:else}
				<Card variant="div" borderColor="gray" hasBorderLeft={false}>
					<Stack size={2} variant="dl">
						<Stack size={1} variant="div">
							<Typography size={2} variant="p" color="primary" weight="bold" align="left">
								名前
							</Typography>
							<Typography size={2} variant="p" color="dark" weight="normal" align="left">
								{data.displayName}
							</Typography>
						</Stack>
						<Stack size={1} variant="div">
							<Typography size={2} variant="p" color="primary" weight="bold" align="left">
								メールアドレス
							</Typography>
							<Typography size={2} variant="p" color="dark" weight="normal" align="left">
								{data.email || '未設定'}
							</Typography>
						</Stack>
					</Stack>
				</Card>
			{/if}
		</Stack>
	</Inner>
</Stack>
