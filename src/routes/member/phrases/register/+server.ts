import { json } from '@sveltejs/kit';
import { saveMyCategory } from '#lib/functions/memberCategory/saveMyCategory';
import type { SaveMyCategoryPayload } from '#lib/types/myCategory';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, locals: { supabase, safeGetSession } }) => {
	const { user } = await safeGetSession();
	if (!user) {
		return json({ ok: false, message: 'ログインしてください。' }, { status: 401 });
	}

	const payload = (await request.json()) as SaveMyCategoryPayload;
	const result = await saveMyCategory(supabase, user.id, payload);
	return json(result, { status: result.ok ? 200 : 400 });
};
