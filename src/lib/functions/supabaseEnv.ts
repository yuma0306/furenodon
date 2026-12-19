import {
	PUBLIC_SITE_URL,
	PUBLIC_SUPABASE_PUBLISHABLE_KEY,
	PUBLIC_SUPABASE_URL
} from '$app/env/public';

export function getSupabaseEnv() {
	const url = PUBLIC_SUPABASE_URL;
	const key = PUBLIC_SUPABASE_PUBLISHABLE_KEY;

	if (!url || !key) {
		throw new Error('Supabase が設定されていません');
	}

	return { url, key };
}

export function getSiteUrl(fallbackOrigin?: string): string {
	const siteUrl = PUBLIC_SITE_URL?.trim();
	if (siteUrl) {
		return siteUrl.replace(/\/$/, '');
	}
	return fallbackOrigin?.replace(/\/$/, '') ?? '';
}
