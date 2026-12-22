import { describe, expect, it, vi } from 'vitest';
import type { ChartOptions } from 'chart.js';
import type { Context } from 'chartjs-plugin-datalabels';
import { Flow } from 'chartjs-chart-sankey';
import { mergician } from 'mergician';
import { getSankeyChartOptions } from './sankey.utils';
import {
  getSankeyDatalabelAlign,
  getSankeyDatalabelDisplay,
  getSankeyDatalabelFormatter,
  getSankeyDatalabelOffset,
  getSankeyDatalabelVector,
} from './sankey.datalabels.utils';

const createFlow = (props: object): Flow => Object.assign(Object.create(Flow.prototype), props);

describe('getSankeyDatalabelFormatter', () => {
  it('formats the parsed flow value of a label', () => {
    const context = {
      datasetIndex: 0,
      dataIndex: 0,
      chart: { getDatasetMeta: () => ({ data: [createFlow({ flow: 1234 })] }) },
    } as unknown as Context;

    expect(getSankeyDatalabelFormatter({ source: 'A', target: 'B', value: 1234 }, context)).toBe(
      (1234).toLocaleString(),
    );
  });

  it('hides the label when the element is not a flow', () => {
    const context = {
      datasetIndex: 0,
      dataIndex: 0,
      chart: { getDatasetMeta: () => ({ data: [{ flow: 1234 }] }) },
    } as unknown as Context;

    expect(getSankeyDatalabelFormatter({}, context)).toBeNull();
    expect(getSankeyDatalabelDisplay(context)).toBe(false);
  });
});

describe('getSankeyDatalabelVector', () => {
  const placeLabelCenter = (
    { vx, vy, offset }: { vx: number; vy: number; offset: number },
    halfWidth: number,
    halfHeight: number,
  ) => {
    const scale = 1 / Math.max(Math.abs(vx), Math.abs(vy));
    return [halfWidth * vx * scale + offset * vx, halfHeight * vy * scale + offset * vy];
  };

  it.each([
    [90, 30, 20, 8],
    [90, -120, 20, 8],
    [-40, 5, 30, 10],
    [5, 200, 25, 9],
    [0, 0, 20, 8],
    [10, 0, 10, 10],
  ])(
    'puts the label centre at (%d, %d) for a %d x %d half size',
    (dx, dy, halfWidth, halfHeight) => {
      const vector = getSankeyDatalabelVector(dx, dy, halfWidth, halfHeight);
      const [x, y] = placeLabelCenter(vector, halfWidth, halfHeight);

      expect(Math.hypot(vector.vx, vector.vy)).toBeCloseTo(1);
      expect(x).toBeCloseTo(dx);
      expect(y).toBeCloseTo(dy);
    },
  );
});

describe('sankey datalabel position and display', () => {
  const labels = {
    padding: 6,
    font: { size: 10, lineHeight: 1, family: 'Consumer' },
    formatter: () => 'ABC',
  };
  const consumerOptions: Partial<ChartOptions<'sankey'>> = { plugins: { datalabels: labels } };

  const getContext = (
    options: Partial<ChartOptions<'sankey'>>,
    {
      thickness = 22,
      length = 200,
      orientation = 'horizontal',
    }: { thickness?: number; length?: number; orientation?: string } = {},
  ) => {
    const vertical = orientation === 'vertical';
    const props = {
      x: 0,
      y: 0,
      x2: vertical ? 0 : length,
      y2: vertical ? length : 0,
      width: vertical ? thickness : 0,
      height: vertical ? 0 : thickness,
    };
    const ctx = { font: '', save: vi.fn(), restore: vi.fn(), measureText: vi.fn() };
    ctx.measureText.mockImplementation(() => ({ width: 30 }));
    return {
      ctx,
      context: {
        active: false,
        datasetIndex: 0,
        dataIndex: 0,
        dataset: { data: [{ from: 'A', to: 'B', flow: 5 }] },
        chart: {
          ctx,
          config: { options },
          getDatasetMeta: () => ({
            data: [
              createFlow({
                flow: 5,
                options: { orientation },
                getProps: () => props,
                getCenterPoint: () => ({ x: 100, y: 40 }),
              }),
            ],
          }),
        },
      } as unknown as Context,
    };
  };

  const getMergedOptions = (options = consumerOptions) =>
    mergician(getSankeyChartOptions({ showValueLabels: true }), options) as Partial<
      ChartOptions<'sankey'>
    >;
  it('measures the label with the consumer formatter, font and padding', () => {
    const options = getMergedOptions();
    const { ctx, context } = getContext(options);
    const align = getSankeyDatalabelAlign(context);
    const offset = getSankeyDatalabelOffset(context);
    const vx = Math.cos((align * Math.PI) / 180);
    const vy = Math.sin((align * Math.PI) / 180);
    const scale = 1 / Math.max(Math.abs(vx), Math.abs(vy));
    const halfWidth = (30 + 12) / 2;
    const halfHeight = (10 + 12) / 2;

    expect(ctx.measureText).toHaveBeenCalledWith('ABC');
    expect(ctx.font).toContain('10px Consumer');
    expect(halfWidth * vx * scale + offset * vx).toBeCloseTo(100);
    expect(halfHeight * vy * scale + offset * vy).toBeCloseTo(40);
  });

  it('measures array and multiline formatters line by line', () => {
    const measure = (formatter: () => string | string[]) => {
      const options = getMergedOptions({ plugins: { datalabels: { ...labels, formatter } } });
      const { ctx, context } = getContext(options);
      const align = getSankeyDatalabelAlign(context);
      return {
        lines: ctx.measureText.mock.calls.map(([line]) => line),
        align,
        offset: getSankeyDatalabelOffset(context),
        fits: getSankeyDatalabelDisplay(getContext(options, { thickness: 32 }).context),
        tooThin: getSankeyDatalabelDisplay(getContext(options, { thickness: 31 }).context),
      };
    };
    const array = measure(() => ['Revenue', '100']);
    const multiline = measure(() => 'Revenue\n100');

    expect(array.lines).toEqual(['Revenue', '100']);
    expect(array).toEqual(multiline);
    expect(array.fits).toBe('auto');
    expect(array.tooThin).toBe(false);
  });

  it('measures the label once per layout pass', () => {
    const formatter = vi.fn(() => 'ABC');
    const options = getMergedOptions({ plugins: { datalabels: { ...labels, formatter } } });
    const { ctx, context } = getContext(options);

    getSankeyDatalabelDisplay(context);
    getSankeyDatalabelAlign(context);
    getSankeyDatalabelOffset(context);

    expect(formatter).toHaveBeenCalledTimes(1);
    expect(ctx.measureText).toHaveBeenCalledTimes(1);
  });

  it('measures the label again for a new layout pass or a hover change', () => {
    const formatter = vi.fn(() => 'ABC');
    const options = getMergedOptions({ plugins: { datalabels: { ...labels, formatter } } });
    const { context } = getContext(options);

    getSankeyDatalabelDisplay(context);
    getSankeyDatalabelDisplay({ ...context });
    context.active = true;
    getSankeyDatalabelDisplay(context);

    expect(formatter).toHaveBeenCalledTimes(3);
  });

  it('shows the label only when the flow is as thick as the label', () => {
    const options = getMergedOptions();

    expect(getSankeyDatalabelDisplay(getContext(options, { thickness: 22 }).context)).toBe('auto');
    expect(getSankeyDatalabelDisplay(getContext(options, { thickness: 21 }).context)).toBe(false);
  });

  it('shows the label only when the flow is as long as the label', () => {
    const options = getMergedOptions();

    expect(getSankeyDatalabelDisplay(getContext(options, { length: 42 }).context)).toBe('auto');
    expect(getSankeyDatalabelDisplay(getContext(options, { length: 41 }).context)).toBe(false);
  });

  it('compares the flow width with the label width for a vertical sankey', () => {
    const options = getMergedOptions();
    const display = (thickness: number, length: number) =>
      getSankeyDatalabelDisplay(
        getContext(options, { orientation: 'vertical', thickness, length }).context,
      );

    expect(display(42, 22)).toBe('auto');
    expect(display(30, 200)).toBe(false);
    expect(display(41, 200)).toBe(false);
    expect(display(100, 21)).toBe(false);
  });
});
