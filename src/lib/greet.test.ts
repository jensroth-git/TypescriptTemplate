import { describe, expect, it } from 'vitest';
import { greet } from './greet.ts';
import { fibonacci } from './fibonacci.ts';

describe('greet', () => {
	it('greets by name', () => {
		expect(greet('World')).toBe('Hello, World!');
	});
});

describe('fibonacci', () => {
	it('computes the sequence', () => {
		expect([0, 1, 2, 3, 4, 5, 6].map(fibonacci)).toEqual([0, 1, 1, 2, 3, 5, 8]);
	});

	it('rejects negative input', () => {
		expect(() => fibonacci(-1)).toThrow(RangeError);
	});
});
