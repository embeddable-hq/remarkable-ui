import { ChartOptions, FontSpec } from 'chart.js';
import { merge, resolve, toFont, toPadding } from 'chart.js/helpers';
import { Flow } from 'chartjs-chart-sankey';
import type { Context } from 'chartjs-plugin-datalabels';
import type { Options } from 'chartjs-plugin-datalabels/types/options';

const getFlow = (context: Context) => {
  const element = context.chart.getDatasetMeta(context.datasetIndex).data[context.dataIndex];
  return element instanceof Flow ? element : undefined;
};

const getEffectiveDatalabelOptions = (context: Context): Options[] => {
  const chartLabels =
    (context.chart.config.options as ChartOptions<'sankey'> | undefined)?.plugins?.datalabels ?? {};
  const datasetLabels = context.dataset.datalabels;
  const labels = merge<Options>({}, [
    chartLabels,
    typeof datasetLabels === 'object' ? datasetLabels : {},
  ]);
  const namedLabels = Object.values(labels.labels ?? {}).filter((label) => label);
  return namedLabels.length
    ? namedLabels.map((label) => merge<Options>({}, [labels, label as Options]))
    : [labels];
};

const resolveDatalabel = (labels: Options, context: Context) => {
  const index = context.dataIndex;
  const value = context.dataset.data[index];
  const text = labels.formatter ? labels.formatter(value, context) : value;
  const font = toFont(resolve([labels.font, {}], context, index) as Partial<FontSpec>);
  const padding = toPadding(
    resolve([labels.padding, 4], context, index) as Parameters<typeof toPadding>[0],
  );
  return {
    lines: [text ?? ''].flat(Infinity).flatMap((line) => String(line ?? '').split('\n')),
    font: font.string,
    lineHeight: font.lineHeight,
    paddingWidth: padding.width,
    paddingHeight: padding.height,
    borderWidth: resolve([labels.borderWidth, 0], context, index) as number,
    rotation: resolve([labels.rotation, 0], context, index) as number,
  };
};

type ResolvedDatalabel = ReturnType<typeof resolveDatalabel>;

const measureDatalabel = (label: ResolvedDatalabel, context: Context) => {
  const { ctx } = context.chart;
  ctx.save();
  ctx.font = label.font;
  const textWidth = Math.max(...label.lines.map((line) => ctx.measureText(line).width));
  ctx.restore();
  const halfWidth = (textWidth + label.paddingWidth) / 2 + label.borderWidth;
  const halfHeight =
    (label.lines.length * label.lineHeight + label.paddingHeight) / 2 + label.borderWidth;
  const rotation = (label.rotation * Math.PI) / 180;
  const cos = Math.abs(Math.cos(rotation));
  const sin = Math.abs(Math.sin(rotation));
  return {
    halfWidth: halfWidth * cos + halfHeight * sin,
    halfHeight: halfWidth * sin + halfHeight * cos,
  };
};

const getDatalabelHalfSize = (labels: ResolvedDatalabel[], context: Context) => {
  const sizes = labels.map((label) => measureDatalabel(label, context));
  return {
    halfWidth: Math.max(...sizes.map((size) => size.halfWidth)),
    halfHeight: Math.max(...sizes.map((size) => size.halfHeight)),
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

const datalabelLayouts = new WeakMap<
  Context,
  { key: string; layout: ReturnType<typeof getSankeyDatalabelVector> & { fits: boolean } }
>();

const getDatalabelLayout = (context: Context) => {
  const flow = getFlow(context);
  if (!flow) return undefined;
  const { x, y, x2, y2, width, height } = flow.getProps(
    ['x', 'y', 'x2', 'y2', 'width', 'height'],
    true,
  );
  const center = flow.getCenterPoint(true);
  const orientation = flow.options.orientation;
  const labels = getEffectiveDatalabelOptions(context).map((options) =>
    resolveDatalabel(options, context),
  );
  const key = JSON.stringify([labels, x, y, x2, y2, width, height, center, orientation]);
  const cached = datalabelLayouts.get(context);
  if (cached?.key === key) return cached.layout;

  const { halfWidth, halfHeight } = getDatalabelHalfSize(labels, context);
  const fits =
    orientation === 'vertical'
      ? 2 * halfWidth <= width && 2 * halfHeight <= Math.abs(y2 - y)
      : 2 * halfHeight <= height && 2 * halfWidth <= Math.abs(x2 - x);
  const layout = {
    fits,
    ...getSankeyDatalabelVector(center.x - x, center.y - y, halfWidth, halfHeight),
  };
  datalabelLayouts.set(context, { key, layout });
  return layout;
};

export const getSankeyDatalabelDisplay = (context: Context) =>
  getDatalabelLayout(context)?.fits ? 'auto' : false;

export const getSankeyDatalabelAlign = (context: Context) => {
  const { vx = 1, vy = 0 } = getDatalabelLayout(context) ?? {};
  return (Math.atan2(vy, vx) * 180) / Math.PI;
};

export const getSankeyDatalabelOffset = (context: Context) =>
  getDatalabelLayout(context)?.offset ?? 0;

export const getSankeyDatalabelFormatter = (_value: unknown, context: Context) =>
  getFlow(context)?.flow.toLocaleString() ?? null;
