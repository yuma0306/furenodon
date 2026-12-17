import { requireMemberSession } from '#lib/functions/memberSession';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { supabase, safeGetSession } }) => {
	const { user: sessionUser } = await safeGetSession();
	await requireMemberSession(supabase, sessionUser);
	return {};
};
