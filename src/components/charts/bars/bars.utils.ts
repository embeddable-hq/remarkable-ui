import { ChartData, ChartOptions, FontSpec, Scale, TRBL } from 'chart.js';
import { toFont, toPadding } from 'chart.js/helpers';
import { getChartColors } from '../charts.constants';
import { getStyleNumber } from '../../../styles/styles.utils';
import { mergician } from 'mergician';
import { BarChartConfigurationProps, BarChartHorizontalConfigurationProps } from './bars.types';
import { Context } from 'chartjs-plugin-datalabels';
import {
  chartjsAxisOptionsLayoutPadding,
  chartjsAxisOptionsLayoutPaddingLarge,
  getChartjsAxisOptions,
  getChartjsAxisOptionsScalesGridColor,
  getChartjsAxisOptionsScalesTicksDefault,
  getChartjsAxisOptionsScalesTicksMuted,
} from '../chartjs.cartesian.constants';

export const getBarChartData = (data: ChartData<'bar'>): ChartData<'bar'> => {
  const chartColors = getChartColors();
  return {
    ...data,
    datasets: data.datasets?.map((dataset, index) => {
      const colors = chartColors[index % chartColors.length];
      const defaultDataset = {
        ...dataset,
        backgroundColor: colors,
        borderColor: colors,
      };

      return mergician(defaultDataset, dataset) as typeof dataset;
    }),
  };
};

const getDatalabelTotalDisplay = (context: Context, showTotalLabels: boolean | undefined) =>
  showTotalLabels && context.datasetIndex === context.chart.data.datasets.length - 1
    ? 'auto'
    : false;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getDatalabelTotalFormatter = (_value: any, context: Context) => {
  const { datasets } = context.chart.data;
  const i = context.dataIndex;

  const total = datasets.reduce((sum, ds) => {
    const val = ds.data[i] as number;
    return sum + (val || 0);
  }, 0);

  return total === 0 ? '' : total;
};

const getBarVerticalChartOptions = (
  config: BarChartConfigurationProps,
): Partial<ChartOptions<'bar'>> => {
  return {
    indexAxis: 'x',
    layout: {
      padding: {
        top: (config.stacked ? config.showTotalLabels : config.showValueLabels)
          ? chartjsAxisOptionsLayoutPadding
          : 0,
      },
    },
    plugins: {
      datalabels: {
        labels: {
          total: {
            align: (context) => {
              const value = context.dataset.data[context.dataIndex] as number;
              return value >= 0 ? 'top' : 'bottom';
            },
          },
          value: {
            align: () => {
              if (config.stacked) {
                return 'center';
              }
              return 'top';
            },
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: {
          display: false,
        },
        ticks: getChartjsAxisOptionsScalesTicksDefault(),
        reverse: config.reverseXAxis,
      },
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: getChartjsAxisOptionsScalesGridColor,
        },
        border: {
          display: false,
        },
        ticks: getChartjsAxisOptionsScalesTicksMuted(),
        min: config.yAxisRangeMin,
        max: config.yAxisRangeMax,
        type: config.showLogarithmicScale ? 'logarithmic' : 'linear',
      },
    },
  };
};

const truncateToWidth = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number) => {
  if (ctx.measureText(text).width <= maxWidth) return text;
  const chars = Array.from(text);
  let low = 0;
  let high = chars.length - 1;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (ctx.measureText(`${chars.slice(0, mid).join('')}…`).width <= maxWidth) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  return `${chars.slice(0, low).join('').trimEnd()}…`;
};

export const fitTickLabelsToWidth = (scale: Scale): void => {
  const { ticks, title, grid } = scale.options as unknown as {
    ticks: {
      padding: number;
      setContext: (context: object) => { font: Partial<FontSpec> };
    };
    title: {
      display: boolean;
      text: string | string[];
      font: Partial<FontSpec>;
      padding: number | TRBL;
    };
    grid: { drawTicks: boolean; tickLength: number };
  };
  const scaleWithContext = scale as unknown as { getContext: (index: number) => object };
  const fallbackFont = scale.chart.options.font;
  const tickMarkLength = grid.drawTicks ? grid.tickLength : 0;
  const titleLines = Array.isArray(title.text) ? title.text.length : 1;
  const titleWidth = title.display
    ? titleLines * toFont(title.font, fallbackFont).lineHeight + toPadding(title.padding).height
    : 0;
  const maxLabelWidth = scale.maxWidth - tickMarkLength - titleWidth - ticks.padding * 2;
  const ctx = scale.ctx;
  ctx.save();
  scale.ticks.forEach((tick, index) => {
    if (typeof tick.label !== 'string') return;
    ctx.font = toFont(
      ticks.setContext(scaleWithContext.getContext(index)).font,
      fallbackFont,
    ).string;
    tick.label = truncateToWidth(ctx, tick.label, maxLabelWidth);
  });
  ctx.restore();
};

const getBarHorizontalChartOptions = (
  config: BarChartHorizontalConfigurationProps,
): Partial<ChartOptions<'bar'>> => {
  return {
    indexAxis: 'y',
    layout: {
      padding: {
        right: (config.stacked ? config.showTotalLabels : config.showValueLabels)
          ? chartjsAxisOptionsLayoutPaddingLarge
          : 0,
      },
    },
    plugins: {
      datalabels: {
        labels: {
          total: {
            align: (context) => {
              const value = context.dataset.data[context.dataIndex] as number;
              return value >= 0 ? 'right' : 'left';
            },
          },
          value: {
            align: () => {
              if (config.stacked) {
                return 'center';
              }
              return 'right';
            },
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: true, color: getChartjsAxisOptionsScalesGridColor },
        border: { display: false },
        ticks: getChartjsAxisOptionsScalesTicksMuted(),
        min: config.xAxisRangeMin,
        max: config.xAxisRangeMax,
        type: config.showLogarithmicScale ? 'logarithmic' : 'linear',
      },
      y: {
        grid: { display: false },
        border: {
          display: false,
        },
        ticks: getChartjsAxisOptionsScalesTicksDefault(),
        reverse: config.reverseYAxis,
        afterTickToLabelConversion: fitTickLabelsToWidth,
      },
    },
  };
};

export const getBarChartOptions = (
  options: BarChartConfigurationProps,
): Partial<ChartOptions<'bar'>> => {
  const baseBarChartOptions: Partial<ChartOptions<'bar'>> = {
    elements: {
      bar: {
        borderRadius: getStyleNumber('--em-barchart-border-radius', '0.375rem'),
      },
    },
    plugins: {
      legend: { display: options.showLegend },
      tooltip: {
        enabled: options.showTooltips,
      },
      datalabels: {
        display: (context) => {
          return options.showValueLabels && context.dataset.data[context.dataIndex] !== 0
            ? 'auto'
            : false;
        },
        labels: {
          total: {
            display: (context) => getDatalabelTotalDisplay(context, options.showTotalLabels),
            formatter: getDatalabelTotalFormatter,
            anchor: (context) => {
              const value = context.dataset.data[context.dataIndex] as number;
              return value >= 0 ? 'end' : 'start';
            },
          },
          value: {
            anchor: (context) => {
              if (options.stacked) {
                return 'center';
              }
              const value = context.dataset.data[context.dataIndex] as number;
              return value >= 0 ? 'end' : 'start';
            },
          },
        },
      },
    },
    scales: {
      x: {
        stacked: Boolean(options.stacked),
        title: {
          display: Boolean(options.xAxisLabel),
          text: options.xAxisLabel ?? '',
        },
        ticks: { display: true },
      },
      y: {
        stacked: Boolean(options.stacked),
        title: {
          display: Boolean(options.yAxisLabel),
          text: options.yAxisLabel ?? '',
        },
        ticks: { display: true },
      },
    },
  };

  const getVerticalHorizontalOptions = options.horizontal
    ? getBarHorizontalChartOptions
    : getBarVerticalChartOptions;

  const verticalHorizontalOptions = getVerticalHorizontalOptions(options);

  return mergician(getChartjsAxisOptions(), baseBarChartOptions, verticalHorizontalOptions);
};
