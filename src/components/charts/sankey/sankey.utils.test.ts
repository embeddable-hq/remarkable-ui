import { describe, expect, it } from 'vitest';
import type { SankeyScriptableContext } from 'chartjs-chart-sankey';
import type { TooltipItem } from 'chart.js';
import type { Context } from 'chartjs-plugin-datalabels';
import {
  getSankeyChartData,
  getSankeyChartOptions,
  getSankeyDatalabelAlign,
  getSankeyDatalabelDisplay,
  getSankeyDatalabelOffset,
  getSankeyNodeColors,
  getSankeyTooltipLabelColor,
} from './sankey.utils';
import { sankeyDataMock } from './sankey.mock';

const rows = sankeyDataMock.datasets[0]!.data;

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
    const dataset = getSankeyChartData(sankeyDataMock).datasets[0]!;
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

  it('returns no datasets when none are given', () => {
    expect(getSankeyChartData({ datasets: [] }).datasets).toEqual([]);
  });
});

describe('getSankeyChartOptions', () => {
  it('maps the configuration to chart options', () => {
    const options = getSankeyChartOptions({ showTooltips: false, showValueLabels: true });

    expect(options.plugins?.tooltip?.enabled).toBe(false);
    expect(options.plugins?.legend?.display).toBe(false);
    expect(options.plugins?.datalabels?.display).toBeTypeOf('function');
  });

  it('hides the value labels by default', () => {
    expect(getSankeyChartOptions({}).plugins?.datalabels?.display).toBe(false);
  });

  it('formats the flow value of a label', () => {
    const formatter = getSankeyChartOptions({}).plugins?.datalabels?.formatter as (
      value: unknown,
    ) => string;

    expect(formatter({ from: 'A', to: 'B', flow: 1234 })).toBe((1234).toLocaleString());
  });
});

describe('sankey datalabel position', () => {
  const context = {
    datasetIndex: 0,
    dataIndex: 0,
    chart: {
      getDatasetMeta: () => ({
        data: [
          {
            options: { orientation: 'horizontal' },
            getProps: () => ({ x: 10, y: 20, width: 100, height: 16 }),
            getCenterPoint: () => ({ x: 40, y: 60 }),
          },
        ],
      }),
    },
  } as unknown as Context;

  it('shows the label only when the flow is as thick as the label', () => {
    expect(getSankeyDatalabelDisplay(16)(context)).toBe('auto');
    expect(getSankeyDatalabelDisplay(17)(context)).toBe(false);
  });

  it('uses the flow width as the thickness of a vertical sankey', () => {
    const vertical = {
      ...context,
      chart: {
        getDatasetMeta: () => ({
          data: [
            {
              options: { orientation: 'vertical' },
              getProps: () => ({ width: 10, height: 100 }),
            },
          ],
        }),
      },
    } as unknown as Context;

    expect(getSankeyDatalabelDisplay(16)(vertical)).toBe(false);
  });

  it('moves the label from the flow start to the flow center', () => {
    expect(getSankeyDatalabelOffset(context)).toBe(50);
    expect(getSankeyDatalabelAlign(context)).toBeCloseTo((Math.atan2(40, 30) * 180) / Math.PI);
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
