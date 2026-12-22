import { describe, expect, it, vi } from 'vitest';
import type { SankeyScriptableContext } from 'chartjs-chart-sankey';
import type { ChartOptions, TooltipItem } from 'chart.js';
import type { Context } from 'chartjs-plugin-datalabels';
import {
  getSankeyChartData,
  getSankeyChartOptions,
  getSankeyDatalabelVector,
  getSankeyNodeColors,
  getSankeyTooltipLabelColor,
  getSankeyDatalabelLayoutOptions,
} from './SankeyChart.utils';

const MOCK_DATA = {
  datasets: [
    {
      data: [
        { from: 'Organic', to: 'Sign up', flow: 40 },
        { from: 'Paid', to: 'Sign up', flow: 25 },
        { from: 'Referral', to: 'Sign up', flow: 15 },
        { from: 'Organic', to: 'Bounce', flow: 30 },
        { from: 'Paid', to: 'Bounce', flow: 20 },
        { from: 'Sign up', to: 'Trial', flow: 50 },
        { from: 'Sign up', to: 'Churn', flow: 30 },
        { from: 'Trial', to: 'Paid plan', flow: 20 },
      ],
    },
  ],
};

const rows = MOCK_DATA.datasets[0]!.data;

describe('getSankeyNodeColors', () => {
  it('assigns one color per unique node', () => {
    const colors = getSankeyNodeColors(rows);

    expect([...colors.keys()]).toEqual([
      'Organic',
      'Sign up',
      'Paid',
      'Referral',
      'Bounce',
      'Trial',
      'Churn',
      'Paid plan',
    ]);
  });
});

describe('getSankeyChartData', () => {
  it('keeps the flows and colors each flow from its nodes', () => {
    const colors = getSankeyNodeColors(rows);
    const dataset = getSankeyChartData(MOCK_DATA).datasets[0]!;
    const ctx = { raw: rows[0] } as SankeyScriptableContext;

    expect(dataset.data).toEqual(rows);
    expect((dataset.colorFrom as (c: SankeyScriptableContext) => string)(ctx)).toBe(
      colors.get('Organic'),
    );
    expect((dataset.colorTo as (c: SankeyScriptableContext) => string)(ctx)).toBe(
      colors.get('Sign up'),
    );
  });

  it('keeps explicit dataset colors', () => {
    const data = { datasets: [{ data: rows, colorFrom: 'red', colorTo: 'blue' }] };

    const dataset = getSankeyChartData(data).datasets[0]!;

    expect(dataset.colorFrom).toBe('red');
    expect(dataset.colorTo).toBe('blue');
  });

  it('colors nodes of a dataset with custom parsing keys', () => {
    const parsing = { from: 'source', to: 'target', flow: 'value' };
    const data = { datasets: [{ data: [{ source: 'A', target: 'B', value: 1 }], parsing }] };
    const colors = getSankeyNodeColors(data.datasets[0]!.data as never, parsing);
    const dataset = getSankeyChartData(data as never).datasets[0]!;
    const ctx = { raw: data.datasets[0]!.data[0] } as unknown as SankeyScriptableContext;

    expect([...colors.keys()]).toEqual(['A', 'B']);
    expect((dataset.colorFrom as (c: SankeyScriptableContext) => string)(ctx)).toBe(
      colors.get('A'),
    );
    expect((dataset.colorTo as (c: SankeyScriptableContext) => string)(ctx)).toBe(colors.get('B'));
  });

  it('returns no datasets when none are given', () => {
    expect(getSankeyChartData({ datasets: [] }).datasets).toEqual([]);
  });
});

describe('getSankeyChartOptions', () => {
  it('maps the configuration to chart options', () => {
    const options = getSankeyChartOptions({ showTooltips: false, showValueLabels: true });

    expect(options.plugins?.tooltip?.enabled).toBe(false);
    expect(options.plugins?.legend?.display).toBe(false);
    expect(options.plugins?.datalabels?.display).toBe('auto');
  });

  it('hides the value labels by default', () => {
    expect(getSankeyChartOptions({}).plugins?.datalabels?.display).toBe(false);
  });

  it('formats the parsed flow value of a label', () => {
    const formatter = getSankeyChartOptions({}).plugins?.datalabels?.formatter as (
      value: unknown,
      context: Context,
    ) => string;
    const context = {
      datasetIndex: 0,
      dataIndex: 0,
      chart: { getDatasetMeta: () => ({ data: [{ flow: 1234 }] }) },
    } as unknown as Context;

    expect(formatter({ source: 'A', target: 'B', value: 1234 }, context)).toBe(
      (1234).toLocaleString(),
    );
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

describe('getSankeyDatalabelLayoutOptions', () => {
  const getContext = (height: number, orientation = 'horizontal') =>
    ({
      datasetIndex: 0,
      dataIndex: 0,
      dataset: { data: [{ from: 'A', to: 'B', flow: 5 }] },
      chart: {
        ctx: { save: vi.fn(), restore: vi.fn(), measureText: () => ({ width: 30 }) },
        getDatasetMeta: () => ({
          data: [
            {
              options: { orientation },
              getProps: (props: string[]) =>
                props.includes('x') ? { x: 0, y: 0 } : { width: 0, height },
              getCenterPoint: () => ({ x: 100, y: 40 }),
            },
          ],
        }),
      },
    }) as unknown as Context;

  const options: Partial<ChartOptions<'sankey'>> = {
    plugins: {
      datalabels: {
        display: 'auto',
        padding: 4,
        font: { size: 10, lineHeight: 1 },
        formatter: () => '5',
      },
    },
  };
  const datalabels = getSankeyDatalabelLayoutOptions(options).plugins!.datalabels!;
  const resolveOption = <T>(option: unknown, context: Context) =>
    (option as (context: Context) => T)(context);

  it('keeps hidden labels hidden', () => {
    const options = { plugins: { datalabels: { display: false } } };

    expect(getSankeyDatalabelLayoutOptions(options)).toBe(options);
  });

  it('shows the label only when the flow is as thick as the label', () => {
    expect(resolveOption(datalabels.display, getContext(18))).toBe('auto');
    expect(resolveOption(datalabels.display, getContext(17))).toBe(false);
  });

  it('centres the label on the flow', () => {
    const context = getContext(18);
    const align = resolveOption<number>(datalabels.align, context);
    const offset = resolveOption<number>(datalabels.offset, context);
    const vx = Math.cos((align * Math.PI) / 180);
    const vy = Math.sin((align * Math.PI) / 180);
    const scale = 1 / Math.max(Math.abs(vx), Math.abs(vy));

    expect(datalabels.anchor).toBe('start');
    expect(19 * vx * scale + offset * vx).toBeCloseTo(100);
    expect(9 * vy * scale + offset * vy).toBeCloseTo(40);
  });

  it('uses the flow width as the thickness of a vertical sankey', () => {
    expect(resolveOption(datalabels.display, getContext(100, 'vertical'))).toBe(false);
  });
});

describe('getSankeyTooltipLabelColor', () => {
  const colorOf = (element: unknown) =>
    getSankeyTooltipLabelColor({ element } as TooltipItem<'sankey'>);

  it('uses the source color of a flow', () => {
    expect(colorOf({ options: { colorFrom: 'red' } })).toEqual({
      backgroundColor: 'red',
      borderColor: 'red',
    });
  });

  it('uses the color of a node', () => {
    expect(colorOf({ node: { color: 'blue' } }).backgroundColor).toBe('blue');
  });
});
