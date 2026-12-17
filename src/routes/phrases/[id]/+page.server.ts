import { error } from '@sveltejs/kit';
import { getPhraseCollectionById } from '#lib/functions/phraseCollections';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const collection = getPhraseCollectionById(params.id);
	if (!collection) {
		error(404, 'フレーズ集が見つかりませんでした');
	}
	return { collection };
};
