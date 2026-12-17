import { getMemberDisplayName } from '#lib/functions/memberDisplayName';
import { requireMemberSession } from '#lib/functions/memberSession';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { supabase, safeGetSession } }) => {
	const { user: sessionUser } = await safeGetSession();
	const { user, profile } = await requireMemberSession(supabase, sessionUser);
	return {
		displayName: getMemberDisplayName(profile, user)
	};
};
