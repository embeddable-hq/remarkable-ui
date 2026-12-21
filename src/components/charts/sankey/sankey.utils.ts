import { ChartData, ChartDataset, ChartOptions, TooltipItem } from 'chart.js';
import type {
  Flow,
  NodeElement,
  SankeyDataPoint,
  SankeyScriptableContext,
} from 'chartjs-chart-sankey';
import type { Context } from 'chartjs-plugin-datalabels';
import { mergician } from 'mergician';
import { getChartColors } from '../charts.constants';
import { getChartjsOptions } from '../chartjs.constants';
import { getStyle, getStyleNumber } from '../../../styles/styles.utils';
import { SankeyChartConfigurationProps } from './sankey.types';

export const getSankeyNodeColors = (data: ChartDataset<'sankey'>['data']) => {
  const chartColors = getChartColors();
  const colors = new Map<string, string>();
  for (const { from, to } of data) {
    for (const key of [from, to]) {
      if (!colors.has(key)) colors.set(key, chartColors[colors.size % chartColors.length]!);
    }
  }
  return colors;
};

export const getSankeyChartData = (data: ChartData<'sankey'>): ChartData<'sankey'> => ({
  ...data,
  datasets:
    data.datasets?.map((dataset) => {
      const colors = getSankeyNodeColors(dataset.data);
      const defaultDataset = {
        colorFrom: (ctx: SankeyScriptableContext) => colors.get(ctx.raw?.from),
        colorTo: (ctx: SankeyScriptableContext) => colors.get(ctx.raw?.to),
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

const getFlowStartToCenter = (context: Context) => {
  const flow = getFlow(context);
  const start = flow.getProps(['x', 'y'], true);
  const center = flow.getCenterPoint(true);
  return { dx: center.x - start.x, dy: center.y - start.y };
};

export const getSankeyDatalabelAlign = (context: Context) => {
  const { dx, dy } = getFlowStartToCenter(context);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
};

export const getSankeyDatalabelOffset = (context: Context) => {
  const { dx, dy } = getFlowStartToCenter(context);
  return Math.hypot(dx, dy);
};

export const getSankeyDatalabelDisplay = (minFlowThickness: number) => (context: Context) => {
  const flow = getFlow(context);
  const { width, height } = flow.getProps(['width', 'height'], true);
  const thickness = flow.options.orientation === 'vertical' ? width : height;
  return thickness >= minFlowThickness ? 'auto' : false;
};

export const getSankeyChartOptions = (
  config: SankeyChartConfigurationProps,
): Partial<ChartOptions<'sankey'>> => {
  const labelHeight =
    getStyleNumber('--em-chart-label-font-size', '0.75rem')! +
    2 * getStyleNumber('--em-chart-label-padding-top-bottom', '0.125rem')!;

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
        display: config.showValueLabels ? getSankeyDatalabelDisplay(labelHeight) : false,
        anchor: 'start',
        align: getSankeyDatalabelAlign,
        offset: getSankeyDatalabelOffset,
        formatter: (value: SankeyDataPoint) => value.flow.toLocaleString(),
      },
    },
  };

  return mergician(getChartjsOptions(), sankeyChartOptions);
};
