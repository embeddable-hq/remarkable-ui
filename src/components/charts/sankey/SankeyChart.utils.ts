import { ChartData, ChartDataset, ChartOptions, FontSpec, TooltipItem } from 'chart.js';
import { resolve, toFont, toPadding } from 'chart.js/helpers';
import type {
  Flow,
  NodeElement,
  SankeyParsingOptions,
  SankeyScriptableContext,
} from 'chartjs-chart-sankey';
import type { Context } from 'chartjs-plugin-datalabels';
import { mergician } from 'mergician';
import { getChartColors } from '../charts.constants';
import { getChartjsOptions } from '../chartjs.constants';
import { getStyle, getStyleNumber } from '../../../styles/styles.utils';
import { SankeyChartConfigurationProps } from './SankeyChart.types';

type SankeyRawItem = Record<string, unknown>;

const getSankeyParsingKeys = (parsing?: Partial<SankeyParsingOptions>) => ({
  from: parsing?.from ?? 'from',
  to: parsing?.to ?? 'to',
});

export const getSankeyNodeColors = (
  data: ChartDataset<'sankey'>['data'],
  parsing?: Partial<SankeyParsingOptions>,
) => {
  const keys = getSankeyParsingKeys(parsing);
  const chartColors = getChartColors();
  const colors = new Map<string, string>();
  for (const item of data as unknown as SankeyRawItem[]) {
    for (const node of [String(item[keys.from]), String(item[keys.to])]) {
      if (!colors.has(node)) colors.set(node, chartColors[colors.size % chartColors.length]!);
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
      const getNodeColor = (ctx: SankeyScriptableContext, key: string) =>
        colors.get(String((ctx.raw as unknown as SankeyRawItem | undefined)?.[key]));
      const defaultDataset = {
        colorFrom: (ctx: SankeyScriptableContext) => getNodeColor(ctx, keys.from),
        colorTo: (ctx: SankeyScriptableContext) => getNodeColor(ctx, keys.to),
      };
      return mergician(defaultDataset, dataset) as ChartDataset<'sankey'>;
    }) ?? [],
});

export const getSankeyTooltipLabelColor = ({ element }: TooltipItem<'sankey'>) => {
  const color = (element as NodeElement).node?.color ?? (element as Flow).options?.colorFrom;
  return { backgroundColor: color, borderColor: color };
};

const getFlow = (context: Context) =>
  context.chart.getDatasetMeta(context.datasetIndex).data[context.dataIndex] as unknown as Flow;

type SankeyDatalabelOptions = NonNullable<
  NonNullable<ChartOptions<'sankey'>['plugins']>['datalabels']
>;

const getDatalabelHalfSize = (labels: SankeyDatalabelOptions, context: Context) => {
  const index = context.dataIndex;
  const value = context.dataset.data[index];
  const text = labels.formatter ? labels.formatter(value, context) : value;
  const lines = String(text ?? '').split('\n');
  const font = toFont(resolve([labels.font, {}], context, index) as Partial<FontSpec>);
  const padding = toPadding(
    resolve([labels.padding, 4], context, index) as Parameters<typeof toPadding>[0],
  );
  const borderWidth = resolve([labels.borderWidth, 0], context, index) as number;
  const { ctx } = context.chart;
  ctx.save();
  ctx.font = font.string;
  const textWidth = Math.max(...lines.map((line) => ctx.measureText(line).width));
  ctx.restore();
  return {
    halfWidth: (textWidth + padding.width) / 2 + borderWidth,
    halfHeight: (lines.length * font.lineHeight + padding.height) / 2 + borderWidth,
  };
};

export const getSankeyDatalabelVector = (
  dx: number,
  dy: number,
  halfWidth: number,
  halfHeight: number,
) => {
  const sx = dx < 0 ? -1 : 1;
  const r = dy / (dx + sx * (halfHeight - halfWidth));
  if (Number.isFinite(r) && Math.abs(r) <= 1) {
    const vx = sx / Math.hypot(1, r);
    return { vx, vy: r * vx, offset: (dx - sx * halfWidth) / vx };
  }
  const sy = dy < 0 ? -1 : 1;
  const q = dx / (dy + sy * (halfWidth - halfHeight));
  const vy = sy / Math.hypot(1, q);
  return { vx: q * vy, vy, offset: (dy - sy * halfHeight) / vy };
};

const getDatalabelVector = (labels: SankeyDatalabelOptions, context: Context) => {
  const flow = getFlow(context);
  const start = flow.getProps(['x', 'y'], true);
  const center = flow.getCenterPoint(true);
  const { halfWidth, halfHeight } = getDatalabelHalfSize(labels, context);
  return getSankeyDatalabelVector(center.x - start.x, center.y - start.y, halfWidth, halfHeight);
};

const isFlowThickEnough = (labels: SankeyDatalabelOptions, context: Context) => {
  const flow = getFlow(context);
  const { width, height } = flow.getProps(['width', 'height'], true);
  const thickness = flow.options.orientation === 'vertical' ? width : height;
  return thickness >= 2 * getDatalabelHalfSize(labels, context).halfHeight;
};

export const getSankeyDatalabelLayoutOptions = (
  options: Partial<ChartOptions<'sankey'>>,
): Partial<ChartOptions<'sankey'>> => {
  const labels = options.plugins?.datalabels;
  if (!labels || labels.display === false) return options;

  return mergician(options, {
    plugins: {
      datalabels: {
        anchor: 'start',
        display: (context: Context) =>
          isFlowThickEnough(labels, context) &&
          resolve([labels.display, true], context, context.dataIndex),
        align: (context: Context) => {
          const { vx, vy } = getDatalabelVector(labels, context);
          return (Math.atan2(vy, vx) * 180) / Math.PI;
        },
        offset: (context: Context) => getDatalabelVector(labels, context).offset,
      },
    },
  }) as Partial<ChartOptions<'sankey'>>;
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
        display: config.showValueLabels ? 'auto' : false,
        formatter: (_value: unknown, context: Context) => getFlow(context).flow.toLocaleString(),
      },
    },
  };

  return mergician(getChartjsOptions(), sankeyChartOptions);
};
