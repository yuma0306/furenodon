import type { SpeechLang } from '#lib/constants/speechLangs';
import type { ActionResult } from '#lib/types/actionResult';
import type { Phrase } from '#lib/types/database';

export type SaveMyCategoryPayload = {
	contentId: string;
	title: string;
	speechLang: SpeechLang;
	phrases: Phrase[];
};

export type SaveMyCategoryResult = ActionResult<{ contentId: string }>;
