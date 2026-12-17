import { redirect } from '@sveltejs/kit';
import { paths } from '#lib/constants/paths';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { safeGetSession } }) => {
	const { user } = await safeGetSession();
	if (user) {
		redirect(303, paths.member);
	}
	return {};
};
