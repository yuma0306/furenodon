import { redirect } from '@sveltejs/kit';
import { paths } from '#lib/constants/paths';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, locals: { supabase } }) => {
	const code = url.searchParams.get('code');
	if (!code) {
		redirect(303, paths.login);
	}

	const { error } = await supabase.auth.exchangeCodeForSession(code);
	if (error) {
		redirect(303, `${paths.login}?error=${encodeURIComponent(error.message)}`);
	}

	redirect(303, paths.member);
};
