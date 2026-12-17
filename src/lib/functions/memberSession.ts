import { redirect } from '@sveltejs/kit';
import type { SupabaseClient, User } from '@supabase/supabase-js';
import { paths } from '#lib/constants/paths';
import type { ProfileRow } from '#lib/types/database';

export async function requireMemberSession(
	supabase: SupabaseClient,
	user: User | null
): Promise<{
	user: User;
	profile: ProfileRow | null;
	profileError: boolean;
}> {
	if (!user) {
		redirect(303, paths.login);
	}

	const { data: profile, error: profileError } = await supabase
		.from('profiles')
		.select('id,email,name,created_at,updated_at')
		.eq('id', user.id)
		.single<ProfileRow>();

	return {
		user,
		profile: profile ?? null,
		profileError: Boolean(profileError)
	};
}
