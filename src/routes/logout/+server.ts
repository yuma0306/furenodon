import { redirect } from '@sveltejs/kit';
import { paths } from '#lib/constants/paths';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ locals: { supabase } }) => {
	await supabase.auth.signOut();
	redirect(303, paths.home);
};
