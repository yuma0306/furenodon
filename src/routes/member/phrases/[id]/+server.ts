import { json } from '@sveltejs/kit';
import { deleteMyCategory } from '#lib/functions/memberCategory/deleteMyCategory';
import { updateMyCategory } from '#lib/functions/memberCategory/updateMyCategory';
import type { SaveMyCategoryPayload } from '#lib/types/myCategory';
import type { RequestHandler } from './$types';

export const PUT: RequestHandler = async ({
	params,
	request,
	locals: { supabase, safeGetSession }
}) => {
	const { user } = await safeGetSession();
	if (!user) {
		return json({ ok: false, message: 'ログインしてください。' }, { status: 401 });
	}

	const payload = (await request.json()) as SaveMyCategoryPayload;
	const result = await updateMyCategory(supabase, user.id, params.id, payload);
	return json(result, { status: result.ok ? 200 : 400 });
};

export const DELETE: RequestHandler = async ({ params, locals: { supabase, safeGetSession } }) => {
	const { user } = await safeGetSession();
	if (!user) {
		return json({ ok: false, message: 'ログインしてください。' }, { status: 401 });
	}

	const result = await deleteMyCategory(supabase, user.id, params.id);
	return json(result, { status: result.ok ? 200 : 400 });
};
