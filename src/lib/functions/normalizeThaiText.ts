export function normalizeThaiText(text: string): string {
	return text.normalize('NFC');
}
