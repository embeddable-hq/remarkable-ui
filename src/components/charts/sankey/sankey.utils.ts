import { ChartData, ChartDataset, ChartOptions, TooltipItem } from 'chart.js';
import { Flow, NodeElement } from 'chartjs-chart-sankey';
import type { SankeyParsingOptions, SankeyScriptableContext } from 'chartjs-chart-sankey';
import { mergician } from 'mergician';
import { getChartColors } from '../charts.constants';
import { getChartjsOptions } from '../chartjs.constants';
import { getStyle, getStyleNumber } from '../../../styles/styles.utils';
import { SankeyChartConfigurationProps } from './sankey.types';
import {
  getSankeyDatalabelAlign,
  getSankeyDatalabelDisplay,
  getSankeyDatalabelFormatter,
  getSankeyDatalabelOffset,
} from './sankey.datalabels.utils';

const getSankeyParsingKeys = (parsing?: Partial<SankeyParsingOptions>) => ({
  from: parsing?.from ?? 'from',
  to: parsing?.to ?? 'to',
});

const getSankeyRawValue = (raw: unknown, key: string) => {
  if (typeof raw !== 'object' || raw === null) return undefined;
  const value: unknown = Reflect.get(raw, key);
  return value === undefined || value === null ? undefined : String(value);
};

const getSankeyNodeColors = (data: readonly unknown[], parsing?: Partial<SankeyParsingOptions>) => {
  const keys = getSankeyParsingKeys(parsing);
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
      const keys = getSankeyParsingKeys(dataset.parsing);
      const colors = getSankeyNodeColors(dataset.data, dataset.parsing);
      const getNodeColor = (ctx: SankeyScriptableContext, key: string) => {
        const node = getSankeyRawValue(ctx.raw, key);
        return node === undefined ? undefined : colors.get(node);
      };
      const defaultDataset = {
        colorFrom: (ctx: SankeyScriptableContext) => getNodeColor(ctx, keys.from),
        colorTo: (ctx: SankeyScriptableContext) => getNodeColor(ctx, keys.to),
      };
      return mergician(defaultDataset, dataset) as ChartDataset<'sankey'>;
    }) ?? [],
});

const getSankeyTooltipLabelColor = ({ element }: TooltipItem<'sankey'>) => {
  const color =
    element instanceof NodeElement
      ? element.node?.color
      : element instanceof Flow
        ? element.options.colorFrom
        : undefined;
  return color === undefined ? undefined : { backgroundColor: color, borderColor: color };
};

export const getSankeyChartOptions = (
  config: SankeyChartConfigurationProps,
): Partial<ChartOptions<'sankey'>> => {
  const sankeyChartOptions: Partial<ChartOptions<'sankey'>> = {
    datasets: {
      sankey: {
        borderWidth: 0,
        nodeLabels: {
          color: getStyle('--em-chart-label-color', '#212129'),
          font: {
            family: getStyle('--em-chart-label-font-family', 'sans-serif'),
            size: getStyleNumber('--em-chart-label-font-size', '0.75rem'),
            weight: getStyleNumber('--em-chart-label-font-weight', '500'),
          },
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
