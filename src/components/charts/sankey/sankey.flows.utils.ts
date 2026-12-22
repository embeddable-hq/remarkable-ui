import type { Plugin } from 'chart.js';
import { color } from 'chart.js/helpers';
import { Flow } from 'chartjs-chart-sankey';

export const SANKEY_FLOW_END_FADE = 0.15;

const toAlpha = (value: string, alpha: number) => color(value).alpha(alpha).rgbString() ?? value;

type FlowEndColors = { from?: string; to?: string };

const withSolidEnds = (gradient: CanvasGradient, ends: FlowEndColors) => {
  const addColorStop = gradient.addColorStop.bind(gradient);
  gradient.addColorStop = (offset, value) => {
    const solid = toAlpha(value, 1);
    if (offset === 0) {
      ends.from = solid;
      addColorStop(0, solid);
      addColorStop(SANKEY_FLOW_END_FADE, value);
    } else {
      ends.to = solid;
      addColorStop(1, solid);
      addColorStop(1 - SANKEY_FLOW_END_FADE, value);
    }
  };
  return gradient;
};

const fillNodeSeams = (flow: Flow, ctx: CanvasRenderingContext2D, ends: FlowEndColors) => {
  const { x, y, x2, y2, width, height } = flow;
  const vertical = flow.options.orientation === 'vertical';
  const seams: [string | undefined, number, number][] = [
    [ends.from, x, y],
    [ends.to, x2, y2],
  ];
  for (const [color, u, w] of seams) {
    if (!color) continue;
    ctx.fillStyle = color;
    if (vertical) ctx.fillRect(u, w - 0.5, width, 1);
    else ctx.fillRect(u - 0.5, w, 1, height);
  }
};

export const drawSankeyFlow = (flow: Flow, ctx: CanvasRenderingContext2D) => {
  if (flow.back) {
    Flow.prototype.draw.call(flow, ctx);
    return;
  }
  const { stroke, createLinearGradient } = ctx;
  const ends: FlowEndColors = {};
  ctx.createLinearGradient = (...args) =>
    withSolidEnds(createLinearGradient.apply(ctx, args), ends);
  ctx.stroke = () => undefined;
  try {
    Flow.prototype.draw.call(flow, ctx);
  } finally {
    ctx.stroke = stroke;
    ctx.createLinearGradient = createLinearGradient;
  }
  if (flow.progress === 1) fillNodeSeams(flow, ctx, ends);
};

const styledFlows = new WeakSet<Flow>();

export const sankeyFlowStylePlugin: Plugin<'sankey'> = {
  id: 'sankeyFlowStyle',
  beforeDatasetDraw: (_chart, { meta }) => {
    for (const element of meta.data) {
      if (element instanceof Flow && !styledFlows.has(element)) {
        styledFlows.add(element);
        element.draw = (ctx) => drawSankeyFlow(element, ctx);
      }
    }
  },
};
