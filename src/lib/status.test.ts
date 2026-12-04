import { describe, expect, it } from 'vitest';
import { bytes, chart, dayClass, unwrap, uptimePct } from './status';

describe('status helpers', () => {
	it('averages uptime over days with data', () => {
		expect(uptimePct([{ date: 'a', uptime: 1 }, { date: 'b', uptime: null }])).toBe(100);
		expect(uptimePct([{ date: 'a', uptime: 1 }, { date: 'b', uptime: 0.9 }])).toBe(95);
		expect(uptimePct([])).toBeNull();
	});

	it('classes day bars', () => {
		expect(dayClass(null)).toBe('n');
		expect(dayClass(1)).toBe('');
		expect(dayClass(0.9)).toBe('w');
	});

	it('formats bytes', () => {
		expect(bytes(0)).toEqual(['0', 'B']);
		expect(bytes(184_000_000_000)).toEqual(['184', 'GB']);
		expect(bytes(3_900_000_000_000)).toEqual(['3.9', 'TB']);
	});

	it('scales the chart to a round maximum', () => {
		const g = chart([{ t: 100, in: 64e6, out: 48e6 }, { t: 105, in: 60e6, out: 40e6 }], 105);
		expect(g.top).toBe(80);
		expect(g.lastIn?.x).toBe(1000);
	});

	it('rejects a non-ok envelope', () => {
		expect(unwrap({ result: 'error' })).toBeNull();
		expect(unwrap(null)).toBeNull();
	});
});
