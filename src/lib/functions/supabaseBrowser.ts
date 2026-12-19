import { createBrowserClient } from '@supabase/ssr';
import { getSupabaseEnv } from '#lib/functions/supabaseEnv';

export function createSupabaseBrowserClient() {
	const { url, key } = getSupabaseEnv();
	return createBrowserClient(url, key);
}
