import type { User } from '@supabase/supabase-js';
import { describe, expect, it } from 'vitest';
import { getMemberDisplayName, getMemberEmail } from '#lib/functions/memberDisplayName';
import type { ProfileRow } from '#lib/types/database';

function createProfile(overrides: Partial<ProfileRow> = {}): ProfileRow {
	return {
		id: 'u1',
		email: 'profile@example.com',
		name: 'プロフィール名',
		created_at: '2026-01-01T00:00:00Z',
		updated_at: '2026-01-01T00:00:00Z',
		...overrides
	};
}

function createUser(overrides: Partial<User> = {}): User {
	return {
		id: 'u1',
		app_metadata: {},
		user_metadata: {},
		aud: 'authenticated',
		created_at: '2026-01-01T00:00:00Z',
		email: 'user@example.com',
		...overrides
	} as User;
}

describe('getMemberDisplayName', () => {
	it('profile の name があれば最優先で返す', () => {
		const profile = createProfile({ name: '田中' });
		const user = createUser({ user_metadata: { full_name: 'Tanaka Taro' } });
		expect(getMemberDisplayName(profile, user)).toBe('田中');
	});

	it('profile の name がない場合は user_metadata.full_name を返す', () => {
		const profile = createProfile({ name: null });
		const user = createUser({ user_metadata: { full_name: 'Tanaka Taro', name: 'Taro' } });
		expect(getMemberDisplayName(profile, user)).toBe('Tanaka Taro');
	});

	it('full_name がない場合は user_metadata.name を返す', () => {
		const user = createUser({ user_metadata: { name: 'Taro' } });
		expect(getMemberDisplayName(null, user)).toBe('Taro');
	});

	it('どこにも名前がない場合は「会員」を返す', () => {
		expect(getMemberDisplayName(null, null)).toBe('会員');
	});
});

describe('getMemberEmail', () => {
	it('profile の email を優先し、なければ user の email を返す', () => {
		expect(getMemberEmail(createProfile({ email: 'p@example.com' }), createUser())).toBe(
			'p@example.com'
		);
		expect(getMemberEmail(createProfile({ email: null }), createUser({ email: 'u@example.com' }))).toBe(
			'u@example.com'
		);
		expect(getMemberEmail(null, null)).toBe('');
	});
});
