export type { PhraseField, WordField } from '#lib/schemas/myCategory';

export type MenuState =
	| {
			type: 'phrase';
			id: string;
	  }
	| {
			type: 'word';
			id: string;
	  }
	| null;
