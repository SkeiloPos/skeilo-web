import { animate, inView, stagger } from 'motion';
import type { DOMKeyframesDefinition } from 'motion';

declare global {
	interface Window {
		__skeiloMotionInit?: boolean;
	}
}

type Direction = 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right' | 'scale-in';

// Expo-out-ish curve: quick start, long gentle settle — feels less mechanical than ease-out.
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DURATIONS: Record<Direction, number> = {
	'fade-up': 0.55,
	'fade-in': 0.5,
	'fade-left': 0.6,
	'fade-right': 0.6,
	'scale-in': 0.5,
};

function keyframesFor(direction: Direction): DOMKeyframesDefinition {
	switch (direction) {
		case 'fade-up':
			return { opacity: [0, 1], y: [24, 0] };
		case 'fade-in':
			return { opacity: [0, 1] };
		case 'fade-left':
			return { opacity: [0, 1], x: [-20, 0] };
		case 'fade-right':
			return { opacity: [0, 1], x: [20, 0] };
		case 'scale-in':
			return { opacity: [0, 1], scale: [0.97, 1] };
	}
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const VIEW_OPTIONS = { amount: 0.2, margin: '0px 0px -10% 0px' } as const;

function initEntrances() {
	document.querySelectorAll<HTMLElement>('[data-motion]').forEach((el) => {
		const direction = el.dataset.motion as Direction;
		if (!(direction in DURATIONS) || prefersReducedMotion()) return;

		const delay = Number(el.dataset.motionDelay ?? 0) / 1000;

		const stop = inView(
			el,
			() => {
				animate(el, keyframesFor(direction), { duration: DURATIONS[direction], delay, ease: EASE });
				stop();
			},
			VIEW_OPTIONS,
		);
	});
}

function initStagger() {
	document.querySelectorAll<HTMLElement>('[data-motion-stagger]').forEach((container) => {
		const children = Array.from(container.children) as HTMLElement[];
		if (!children.length || prefersReducedMotion()) return;

		const stop = inView(
			container,
			() => {
				animate(children, { opacity: [0, 1], y: [24, 0] }, { duration: 0.5, delay: stagger(0.1), ease: EASE });
				stop();
			},
			VIEW_OPTIONS,
		);
	});
}

interface ParsedMetric {
	prefix: string;
	suffix: string;
	decimals: number;
	value: number;
}

// Splits "−41%", "3×", "99.9%", "< 24h" or "2 sem" into a static prefix/suffix
// and the numeric part that gets counted up, so the displayed text matches
// the original copy exactly once the count finishes.
function parseMetric(text: string): ParsedMetric | null {
	const match = text.trim().match(/^(\D*?)(\d+(?:[.,]\d+)?)(\D*)$/);
	if (!match) return null;

	const [, prefix, numberStr, suffix] = match;
	const normalized = numberStr.replace(',', '.');
	const decimals = normalized.includes('.') ? normalized.split('.')[1].length : 0;

	return { prefix, suffix, decimals, value: parseFloat(normalized) };
}

function initCountUp() {
	document.querySelectorAll<HTMLElement>('[data-motion-countup]').forEach((el) => {
		const original = el.textContent ?? '';
		const parsed = parseMetric(original);
		if (!parsed || prefersReducedMotion()) return;

		const stop = inView(
			el,
			() => {
				animate(0, parsed.value, {
					duration: 1.3,
					ease: EASE,
					onUpdate: (latest) => {
						el.textContent = `${parsed.prefix}${latest.toFixed(parsed.decimals)}${parsed.suffix}`;
					},
					onComplete: () => {
						el.textContent = original;
					},
				});
				stop();
			},
			{ amount: 0.4 },
		);
	});
}

function init() {
	if (window.__skeiloMotionInit) return;
	window.__skeiloMotionInit = true;

	initEntrances();
	initStagger();
	initCountUp();
}

init();
