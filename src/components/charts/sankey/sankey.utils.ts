import { ChartData, ChartDataset, ChartOptions, FontSpec, Plugin, TooltipItem } from 'chart.js';
import { Flow, NodeElement } from 'chartjs-chart-sankey';
import type {
  SankeyNode,
  SankeyParsingOptions,
  SankeyScriptableContext,
} from 'chartjs-chart-sankey';
import { mergician } from 'mergician';
import { getChartColors } from '../charts.constants';
import { getChartjsOptions } from '../chartjs.constants';
import { getChartjsAxisOptionsScalesTicksDefault } from '../chartjs.cartesian.constants';
import { SankeyChartConfigurationProps } from './sankey.types';
import {
  getSankeyDatalabelAlign,
  getSankeyDatalabelDisplay,
  getSankeyDatalabelFormatter,
  getSankeyDatalabelOffset,
} from './sankey.datalabels.utils';
import { sankeyFlowStylePlugin } from './sankey.flows.utils';

const getSankeyParsingKeys = (...scopes: (Partial<SankeyParsingOptions> | undefined)[]) => ({
  from: scopes.find((parsing) => parsing?.from)?.from ?? 'from',
  to: scopes.find((parsing) => parsing?.to)?.to ?? 'to',
});

const getChartSankeyParsing = (ctx: SankeyScriptableContext) =>
  (ctx.chart.config.options as ChartOptions<'sankey'> | undefined)?.datasets?.sankey?.parsing;

const getSankeyRawValue = (raw: unknown, key: string) => {
  if (typeof raw !== 'object' || raw === null) return undefined;
  const value: unknown = Reflect.get(raw, key);
  return value === undefined || value === null ? undefined : String(value);
};

const getSankeyNodeColors = (data: readonly unknown[], keys: { from: string; to: string }) => {
  const chartColors = getChartColors();
  const colors = new Map<string, string>();
  for (const item of data) {
    for (const node of [getSankeyRawValue(item, keys.from), getSankeyRawValue(item, keys.to)]) {
      if (node !== undefined && !colors.has(node)) {
        colors.set(node, chartColors[colors.size % chartColors.length]!);
      }
    }
  }
  return colors;
};

export const getSankeyChartData = (data: ChartData<'sankey'>): ChartData<'sankey'> => ({
  ...data,
  datasets:
    data.datasets?.map((dataset) => {
      const colorsByKeys = new Map<string, Map<string, string>>();
      const getNodeColor = (ctx: SankeyScriptableContext, side: 'from' | 'to') => {
        const keys = getSankeyParsingKeys(dataset.parsing, getChartSankeyParsing(ctx));
        const cacheKey = JSON.stringify(keys);
        if (!colorsByKeys.has(cacheKey)) {
          colorsByKeys.set(cacheKey, getSankeyNodeColors(dataset.data, keys));
        }
        const node = getSankeyRawValue(ctx.raw, keys[side]);
        return node === undefined ? undefined : colorsByKeys.get(cacheKey)!.get(node);
      };
      const defaultDataset = {
        colorFrom: (ctx: SankeyScriptableContext) => getNodeColor(ctx, 'from'),
        colorTo: (ctx: SankeyScriptableContext) => getNodeColor(ctx, 'to'),
      };
      return mergician(defaultDataset, dataset) as ChartDataset<'sankey'>;
    }) ?? [],
});

const getSankeyNodeLabelPosition = (node: SankeyNode) => {
  if (node.from.length === 0) return 'left';
  if (node.to.length === 0) return 'right';
  return 'auto';
};

const getSankeyFlowColor = ({ options }: Flow) =>
  options.flowColor ?? (options.colorMode === 'to' ? options.colorTo : options.colorFrom);

const getSankeyTooltipLabelColor = ({ element }: TooltipItem<'sankey'>) => {
  const color =
    element instanceof NodeElement
      ? element.node?.color
      : element instanceof Flow
        ? getSankeyFlowColor(element)
        : undefined;
  return color === undefined ? undefined : { backgroundColor: color, borderColor: color };
};

export const getSankeyChartPlugins = (): Plugin<'sankey'>[] => [sankeyFlowStylePlugin];

export const getSankeyChartOptions = (
  config: SankeyChartConfigurationProps,
): Partial<ChartOptions<'sankey'>> => {
  const ticks = getChartjsAxisOptionsScalesTicksDefault();
  const sankeyChartOptions: Partial<ChartOptions<'sankey'>> = {
    datasets: {
      sankey: {
        borderWidth: 0,
        alpha: 0.6,
        nodeLabels: {
          color: ticks.color as string,
          font: ticks.font as Partial<FontSpec>,
          position: getSankeyNodeLabelPosition,
        },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: config.showTooltips,
        callbacks: { labelColor: getSankeyTooltipLabelColor },
      },
      datalabels: {
        display: config.showValueLabels ? getSankeyDatalabelDisplay : false,
        anchor: 'start',
        align: getSankeyDatalabelAlign,
        offset: getSankeyDatalabelOffset,
        formatter: getSankeyDatalabelFormatter,
      },
    },
  };

  return mergician(getChartjsOptions(), sankeyChartOptions);
};
