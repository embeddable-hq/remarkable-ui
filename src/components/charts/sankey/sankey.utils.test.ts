import { describe, expect, it } from 'vitest';
import type { SankeyNode, SankeyScriptableContext } from 'chartjs-chart-sankey';
import type { ChartData, ChartOptions, TooltipItem, TooltipModel } from 'chart.js';
import { getChartColors } from '../charts.constants';
import { getChartjsAxisOptionsScalesTicksDefault } from '../chartjs.cartesian.constants';
import { Flow, NodeElement } from 'chartjs-chart-sankey';
import { mergician } from 'mergician';
import { getSankeyChartData, getSankeyChartOptions } from './sankey.utils';
import {
  getSankeyDatalabelAlign,
  getSankeyDatalabelDisplay,
  getSankeyDatalabelFormatter,
  getSankeyDatalabelOffset,
} from './sankey.datalabels.utils';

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

const createFlow = (props: object): Flow => Object.assign(Object.create(Flow.prototype), props);

const getFlowColors = (
  data: ChartData<'sankey'>,
  options: Partial<ChartOptions<'sankey'>> = {},
) => {
  const dataset = getSankeyChartData(data).datasets[0]!;
  const colorOf = (option: unknown, raw: unknown) =>
    (option as (ctx: SankeyScriptableContext) => string | undefined)({
      raw,
      chart: { config: { options } },
    } as unknown as SankeyScriptableContext);
  return (dataset.data as unknown[]).map((raw) => [
    colorOf(dataset.colorFrom, raw),
    colorOf(dataset.colorTo, raw),
  ]);
};

describe('getSankeyChartData', () => {
  it('keeps the flows and colors each node by its first appearance', () => {
    const colors = getChartColors();
    const [organic, signUp, paid, referral, bounce, trial, churn, paidPlan] = colors;

    expect(getSankeyChartData(MOCK_DATA).datasets[0]!.data).toEqual(rows);
    expect(getFlowColors(MOCK_DATA)).toEqual([
      [organic, signUp],
      [paid, signUp],
      [referral, signUp],
      [organic, bounce],
      [paid, bounce],
      [signUp, trial],
      [signUp, churn],
      [trial, paidPlan],
    ]);
  });

  it('keeps explicit dataset colors', () => {
    const data = { datasets: [{ data: rows, colorFrom: 'red', colorTo: 'blue' }] };

    const dataset = getSankeyChartData(data).datasets[0]!;

    expect(dataset.colorFrom).toBe('red');
    expect(dataset.colorTo).toBe('blue');
  });

  it('colors nodes of a dataset with custom parsing keys', () => {
    const [a, b] = getChartColors();
    const parsing = { from: 'source', to: 'target', flow: 'value' };
    const data = { datasets: [{ data: [{ source: 'A', target: 'B', value: 1 }], parsing }] };

    expect(getFlowColors(data as never)).toEqual([[a, b]]);
  });

  it('colors nodes with chart-level parsing keys', () => {
    const [a, b] = getChartColors();
    const data = { datasets: [{ data: [{ source: 'A', target: 'B', value: 1 }] }] };
    const options = { datasets: { sankey: { parsing: { from: 'source', to: 'target' } } } };

    expect(getFlowColors(data as never, options as never)).toEqual([[a, b]]);
  });

  it('prefers dataset parsing keys over chart-level keys, one key at a time', () => {
    const [a, b] = getChartColors();
    const data = {
      datasets: [{ data: [{ origin: 'A', from: 'X', target: 'B' }], parsing: { from: 'origin' } }],
    };
    const options = { datasets: { sankey: { parsing: { from: 'source', to: 'target' } } } };

    expect(getFlowColors(data as never, options as never)).toEqual([[a, b]]);
  });

  it('skips missing node values', () => {
    const [a, zero] = getChartColors();
    const data = { datasets: [{ data: [{ from: 'A' }, null, 'B', { from: 0, to: null }] }] };

    expect(getFlowColors(data as never)).toEqual([
      [a, undefined],
      [undefined, undefined],
      [undefined, undefined],
      [zero, undefined],
    ]);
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
    expect(options.plugins?.datalabels?.display).toBe(getSankeyDatalabelDisplay);
  });

  it('styles flows and node labels like the other charts', () => {
    const sankey = getSankeyChartOptions({}).datasets!.sankey!;
    const position = sankey.nodeLabels!.position as (node: SankeyNode) => string;
    const node = (from: number, to: number) =>
      ({ from: Array(from).fill({}), to: Array(to).fill({}) }) as unknown as SankeyNode;

    expect(sankey).toMatchObject({ alpha: 0.6 });
    expect(sankey.colorMode).toBeUndefined();
    expect(sankey.nodeLabels).toMatchObject({
      color: getChartjsAxisOptionsScalesTicksDefault().color,
      font: getChartjsAxisOptionsScalesTicksDefault().font,
    });
    expect([position(node(0, 1)), position(node(1, 1)), position(node(1, 0))]).toEqual([
      'left',
      'auto',
      'right',
    ]);
  });

  it('hides the value labels by default', () => {
    expect(getSankeyChartOptions({}).plugins?.datalabels?.display).toBe(false);
  });

  it('sets the automatic position as defaults', () => {
    const datalabels = getSankeyChartOptions({ showValueLabels: true }).plugins!.datalabels!;

    expect(datalabels.anchor).toBe('start');
    expect(datalabels.align).toBe(getSankeyDatalabelAlign);
    expect(datalabels.offset).toBe(getSankeyDatalabelOffset);
    expect(datalabels.display).toBe(getSankeyDatalabelDisplay);
    expect(datalabels.formatter).toBe(getSankeyDatalabelFormatter);
  });

  it('keeps explicit consumer position and display values', () => {
    const explicit = { anchor: 'center', align: 'end', offset: 8, display: true } as const;

    const options = mergician(getSankeyChartOptions({ showValueLabels: true }), {
      plugins: { datalabels: explicit },
    }) as Partial<ChartOptions<'sankey'>>;
    const datalabels = options.plugins!.datalabels!;

    expect(datalabels).toMatchObject(explicit);
  });
});

describe('sankey tooltip label color', () => {
  const colorOf = (element: unknown) => {
    const labelColor = getSankeyChartOptions({}).plugins!.tooltip!.callbacks!.labelColor!;
    return labelColor.call({} as TooltipModel<'sankey'>, { element } as TooltipItem<'sankey'>);
  };

  it('uses the source color of a flow', () => {
    expect(colorOf(createFlow({ options: { colorFrom: 'red' } }))).toEqual({
      backgroundColor: 'red',
      borderColor: 'red',
    });
  });

  it('uses the color of a node', () => {
    const node = Object.assign(new NodeElement(), { node: { color: 'blue' } });

    expect(colorOf(node)?.backgroundColor).toBe('blue');
  });

  it.each([
    [{ colorFrom: 'red', colorTo: 'blue', colorMode: 'gradient', flowColor: null }, 'red'],
    [{ colorFrom: 'red', colorTo: 'blue', colorMode: 'from', flowColor: null }, 'red'],
    [{ colorFrom: 'red', colorTo: 'blue', colorMode: 'to', flowColor: null }, 'blue'],
    [{ colorFrom: 'red', colorTo: 'blue', colorMode: 'to', flowColor: 'green' }, 'green'],
  ])('uses the band color of a flow with options %o', (options, color) => {
    expect(colorOf(createFlow({ options }))?.backgroundColor).toBe(color);
  });

  it('keeps the default color for other elements', () => {
    expect(colorOf({ options: { colorFrom: 'red' } })).toBeUndefined();
  });
});
