export function fibonacci(n: number): number {
	if (n < 0) {
		throw new RangeError(`n must be >= 0, got ${n}`);
	}
	let a = 0;
	let b = 1;
	for (let i = 0; i < n; i++) {
		[a, b] = [b, a + b];
	}
	return a;
}
