<script lang="ts">
	import AuthForm from '#lib/components/AuthForm.svelte';
	import Crumbs from '#lib/components/Crumbs.svelte';
	import Inner from '#lib/components/Inner.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import { paths } from '#lib/constants/paths';
</script>

<Stack size={2} variant="div">
	<Crumbs items={[{ text: 'ログイン', href: paths.login }]} />
	<Inner>
		<AuthForm mode="login" />
	</Inner>
</Stack>
