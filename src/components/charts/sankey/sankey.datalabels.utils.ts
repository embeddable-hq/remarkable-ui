import { ChartOptions, FontSpec } from 'chart.js';
import { resolve, toFont, toPadding } from 'chart.js/helpers';
import { Flow } from 'chartjs-chart-sankey';
import type { Context } from 'chartjs-plugin-datalabels';

const getFlow = (context: Context) => {
  const element = context.chart.getDatasetMeta(context.datasetIndex).data[context.dataIndex];
  return element instanceof Flow ? element : undefined;
};

type SankeyDatalabelOptions = NonNullable<
  NonNullable<ChartOptions<'sankey'>['plugins']>['datalabels']
>;

const getDatalabelOptions = (context: Context): SankeyDatalabelOptions =>
  (context.chart.config.options as ChartOptions<'sankey'> | undefined)?.plugins?.datalabels ?? {};

const getDatalabelHalfSize = (context: Context) => {
  const labels = getDatalabelOptions(context);
  const index = context.dataIndex;
  const value = context.dataset.data[index];
  const text = labels.formatter ? labels.formatter(value, context) : value;
  const lines = [text ?? ''].flat(Infinity).flatMap((line) => String(line ?? '').split('\n'));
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

const getDatalabelLayout = (context: Context) => {
  const flow = getFlow(context);
  if (!flow) return undefined;
  const { x, y, x2, y2, width, height } = flow.getProps(
    ['x', 'y', 'x2', 'y2', 'width', 'height'],
    true,
  );
  const center = flow.getCenterPoint(true);
  const { halfWidth, halfHeight } = getDatalabelHalfSize(context);
  const fits =
    flow.options.orientation === 'vertical'
      ? 2 * halfWidth <= width && 2 * halfHeight <= Math.abs(y2 - y)
      : 2 * halfHeight <= height && 2 * halfWidth <= Math.abs(x2 - x);
  return { fits, ...getSankeyDatalabelVector(center.x - x, center.y - y, halfWidth, halfHeight) };
};

const datalabelLayouts = new WeakMap<
  Context,
  { active: boolean; layout: ReturnType<typeof getDatalabelLayout> }
>();

const getCachedDatalabelLayout = (context: Context) => {
  const cached = datalabelLayouts.get(context);
  if (cached && cached.active === context.active) return cached.layout;
  const layout = getDatalabelLayout(context);
  datalabelLayouts.set(context, { active: context.active, layout });
  return layout;
};

export const getSankeyDatalabelDisplay = (context: Context) =>
  getCachedDatalabelLayout(context)?.fits ? 'auto' : false;

export const getSankeyDatalabelAlign = (context: Context) => {
  const { vx = 1, vy = 0 } = getCachedDatalabelLayout(context) ?? {};
  return (Math.atan2(vy, vx) * 180) / Math.PI;
};

export const getSankeyDatalabelOffset = (context: Context) =>
  getCachedDatalabelLayout(context)?.offset ?? 0;

export const getSankeyDatalabelFormatter = (_value: unknown, context: Context) =>
  getFlow(context)?.flow.toLocaleString() ?? null;
