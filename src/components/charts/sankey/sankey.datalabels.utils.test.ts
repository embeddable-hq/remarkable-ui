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
    { directionX, directionY, offset }: { directionX: number; directionY: number; offset: number },
    halfWidth: number,
    halfHeight: number,
  ) => {
    const scale = 1 / Math.max(Math.abs(directionX), Math.abs(directionY));
    return [
      halfWidth * directionX * scale + offset * directionX,
      halfHeight * directionY * scale + offset * directionY,
    ];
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
    (distanceX, distanceY, halfWidth, halfHeight) => {
      const vector = getSankeyDatalabelVector(distanceX, distanceY, halfWidth, halfHeight);
      const [x, y] = placeLabelCenter(vector, halfWidth, halfHeight);

      expect(Math.hypot(vector.directionX, vector.directionY)).toBeCloseTo(1);
      expect(x).toBeCloseTo(distanceX);
      expect(y).toBeCloseTo(distanceY);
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
      datasetLabels,
    }: {
      thickness?: number;
      length?: number;
      orientation?: string;
      datasetLabels?: object;
    } = {},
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
        dataset: { data: [{ from: 'A', to: 'B', flow: 5 }], datalabels: datasetLabels },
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
    const directionX = Math.cos((align * Math.PI) / 180);
    const directionY = Math.sin((align * Math.PI) / 180);
    const scale = 1 / Math.max(Math.abs(directionX), Math.abs(directionY));
    const halfWidth = (30 + 12) / 2;
    const halfHeight = (10 + 12) / 2;

    expect(ctx.measureText).toHaveBeenCalledWith('ABC');
    expect(ctx.font).toContain('10px Consumer');
    expect(halfWidth * directionX * scale + offset * directionX).toBeCloseTo(100);
    expect(halfHeight * directionY * scale + offset * directionY).toBeCloseTo(40);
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

  it('measures the label once while its inputs stay the same', () => {
    const options = getMergedOptions();
    const { ctx, context } = getContext(options);

    getSankeyDatalabelDisplay(context);
    getSankeyDatalabelAlign(context);
    getSankeyDatalabelOffset(context);
    context.active = true;
    getSankeyDatalabelDisplay(context);

    expect(ctx.measureText).toHaveBeenCalledTimes(1);
  });

  it('measures the label again when the formatted text changes on the same context', () => {
    const formatter = (_value: unknown, context: Context & { clicked?: boolean }) =>
      context.clicked ? 'Clicked label' : 'ABC';
    const options = getMergedOptions({ plugins: { datalabels: { ...labels, formatter } } });
    const { ctx, context } = getContext(options);
    ctx.measureText.mockImplementation((text: string) => ({ width: text.length * 6 }));
    const before = getSankeyDatalabelOffset(context);

    Object.assign(context, { clicked: true });

    expect(getSankeyDatalabelOffset(context)).not.toBeCloseTo(before);
    expect(ctx.measureText).toHaveBeenLastCalledWith('Clicked label');
  });

  it('measures the label again when a sizing input changes on the same context', () => {
    const font = vi.fn(() => ({ size: 10, lineHeight: 1, family: 'Consumer' }));
    const options = getMergedOptions({ plugins: { datalabels: { ...labels, font } } });
    const { ctx, context } = getContext(options);

    getSankeyDatalabelDisplay(context);
    font.mockReturnValue({ size: 30, lineHeight: 1, family: 'Consumer' });

    expect(getSankeyDatalabelDisplay(context)).toBe(false);
    expect(ctx.measureText).toHaveBeenCalledTimes(2);
  });

  it('measures the dataset label overrides', () => {
    const options = getMergedOptions();
    const datasetLabels = { font: { size: 32 }, formatter: () => 'Dataset' };
    const { ctx, context } = getContext(options, { datasetLabels });

    expect(getSankeyDatalabelDisplay(getContext(options).context)).toBe('auto');
    expect(getSankeyDatalabelDisplay(context)).toBe(false);
    expect(ctx.measureText).toHaveBeenCalledWith('Dataset');
    expect(ctx.font).toContain('32px Consumer');
  });

  it('measures the rotated label box', () => {
    const rotated = getMergedOptions({ plugins: { datalabels: { ...labels, rotation: 90 } } });
    const display = (thickness: number, length = 200) =>
      getSankeyDatalabelDisplay(getContext(rotated, { thickness, length }).context);

    expect(display(41)).toBe(false);
    expect(display(43)).toBe('auto');
    expect(display(43, 21)).toBe(false);
    expect(display(43, 23)).toBe('auto');
  });

  it.each([0, 30, 90, -135])('centres a label rotated by %i degrees on the flow', (rotation) => {
    const options = getMergedOptions({ plugins: { datalabels: { ...labels, rotation } } });
    const { context } = getContext(options);
    const align = (getSankeyDatalabelAlign(context) * Math.PI) / 180;
    const offset = getSankeyDatalabelOffset(context);
    const radians = (rotation * Math.PI) / 180;
    const [w, h] = [30 + 12, 10 + 12];
    const directionX = Math.cos(align);
    const directionY = Math.sin(align);
    const scale = 1 / Math.max(Math.abs(directionX), Math.abs(directionY));
    const rotatedHalfWidth =
      Math.abs((w / 2) * Math.cos(radians)) + Math.abs((h / 2) * Math.sin(radians));
    const rotatedHalfHeight =
      Math.abs((w / 2) * Math.sin(radians)) + Math.abs((h / 2) * Math.cos(radians));

    expect(rotatedHalfWidth * directionX * scale + offset * directionX).toBeCloseTo(100);
    expect(rotatedHalfHeight * directionY * scale + offset * directionY).toBeCloseTo(40);
  });

  it('fits the largest named label', () => {
    const options = getMergedOptions({
      plugins: {
        datalabels: {
          ...labels,
          labels: { value: {}, title: { font: { size: 30 }, formatter: () => 'Title' } },
        },
      },
    });
    const { ctx, context } = getContext(options);

    expect(getSankeyDatalabelDisplay(context)).toBe(false);
    expect(ctx.measureText.mock.calls.map(([line]) => line)).toEqual(['ABC', 'Title']);
    expect(getSankeyDatalabelDisplay(getContext(options, { thickness: 42 }).context)).toBe('auto');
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
