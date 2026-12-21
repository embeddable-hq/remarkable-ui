import { CartesianScaleOptions, Chart, FontSpec, Scale, TRBL } from 'chart.js';
import { toFont, toPadding } from 'chart.js/helpers';

export type ChartPointClicked = { datasetIndex: number; index: number };

export const getChartPointClicked = (
  event: React.MouseEvent<HTMLCanvasElement>,
): ChartPointClicked | undefined => {
  const chart = Chart.getChart(event.nativeEvent.target as HTMLCanvasElement);

  if (!chart) return undefined;

  const points = chart.getElementsAtEventForMode(
    event.nativeEvent,
    'nearest',
    { intersect: true },
    false,
  );

  const el = points[0];
  if (!el) return undefined;

  return { datasetIndex: el.datasetIndex, index: el.index };
};

const truncateToWidth = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number) => {
  if (ctx.measureText(text).width <= maxWidth) return text;
  const chars = Array.from(text);
  let fitCount = 0;
  let maxCount = chars.length - 1;
  while (fitCount < maxCount) {
    const mid = Math.ceil((fitCount + maxCount) / 2);
    if (ctx.measureText(`${chars.slice(0, mid).join('')}…`).width <= maxWidth) {
      fitCount = mid;
    } else {
      maxCount = mid - 1;
    }
  }
  return `${chars.slice(0, fitCount).join('').trimEnd()}…`;
};

type ScaleInternals = {
  getContext: (index: number) => object;
  options: { ticks: { setContext: (context: object) => { font: Partial<FontSpec> } } };
};

const getTickFont = (scale: Scale<CartesianScaleOptions>, index: number) => {
  const { getContext, options } = scale as unknown as ScaleInternals;
  return toFont(
    options.ticks.setContext(getContext.call(scale, index)).font,
    scale.chart.options.font,
  );
};

const getTickLabelMaxWidth = (scale: Scale<CartesianScaleOptions>) => {
  const { ticks, title, grid } = scale.options;
  const tickMarkLength = grid.drawTicks ? (grid.tickLength ?? 0) : 0;
  const titleLines = Array.isArray(title.text) ? title.text.length : 1;
  const titleSize = title.display
    ? titleLines * toFont(title.font as Partial<FontSpec>, scale.chart.options.font).lineHeight +
      toPadding(title.padding as number | TRBL).height
    : 0;
  return scale.maxWidth - tickMarkLength - titleSize - ticks.padding * 2;
};

export const fitTickLabelsToWidth = (scale: Scale<CartesianScaleOptions>): void => {
  const maxLabelWidth = getTickLabelMaxWidth(scale);
  const ctx = scale.ctx;
  ctx.save();
  scale.ticks.forEach((tick, index) => {
    if (typeof tick.label !== 'string') return;
    ctx.font = getTickFont(scale, index).string;
    tick.label = truncateToWidth(ctx, tick.label, maxLabelWidth);
  });
  ctx.restore();
};
