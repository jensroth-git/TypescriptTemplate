import { greet } from './lib/greet.ts';
import { fibonacci } from './lib/fibonacci.ts';

function main(): void {
	const runtime = detectRuntime();
	console.log(greet(`TypeScript on ${runtime}`));

	//A small loop – handy for testing breakpoints and step-debugging.
	for (let i = 1; i <= 10; i++) {
		console.log(`fibonacci(${i}) = ${fibonacci(i)}`);
	}
}

function detectRuntime(): string {
	const bun = (globalThis as { Bun?: { version: string } }).Bun;
	return bun ? `Bun ${bun.version}` : `Node ${process.version}`;
}

main();
