type ActionFailure = {
	ok: false;
	message: string;
};

type ActionSuccess<T extends Record<string, unknown> = Record<string, never>> = {
	ok: true;
} & T;

export type ActionResult<T extends Record<string, unknown> = Record<string, never>> =
	ActionSuccess<T> | ActionFailure;

export type SimpleActionResult = { ok: true } | { ok: false };
