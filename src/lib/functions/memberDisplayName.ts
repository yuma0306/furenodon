import type { User } from '@supabase/supabase-js';
import type { ProfileRow } from '#lib/types/database';

export function getMemberDisplayName(profile: ProfileRow | null, user: User | null): string {
	const metadataName =
		typeof user?.user_metadata?.full_name === 'string'
			? user.user_metadata.full_name
			: typeof user?.user_metadata?.name === 'string'
				? user.user_metadata.name
				: null;
	return profile?.name ?? metadataName ?? '会員';
}

export function getMemberEmail(profile: ProfileRow | null, user: User | null) {
	return profile?.email ?? user?.email ?? '';
}
