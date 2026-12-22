import type { Plugin } from 'chart.js';
import { color } from 'chart.js/helpers';
import { Flow } from 'chartjs-chart-sankey';

export const SANKEY_FLOW_END_FADE = 0.15;

const toAlpha = (value: string, alpha: number) => color(value).alpha(alpha).rgbString() ?? value;

const createFlowGradients = (
  ctx: CanvasRenderingContext2D,
  createLinearGradient: CanvasRenderingContext2D['createLinearGradient'],
  args: Parameters<CanvasRenderingContext2D['createLinearGradient']>,
) => {
  const fill = createLinearGradient.apply(ctx, args);
  const edge = createLinearGradient.apply(ctx, args);
  const addFillStop = fill.addColorStop.bind(fill);
  fill.addColorStop = (offset, value) => {
    const [end, fade] = offset === 0 ? [0, SANKEY_FLOW_END_FADE] : [1, 1 - SANKEY_FLOW_END_FADE];
    addFillStop(end, toAlpha(value, 1));
    addFillStop(fade, value);
    edge.addColorStop(end, toAlpha(value, 1));
    edge.addColorStop(fade, toAlpha(value, 0));
  };
  return { fill, edge };
};

export const drawSankeyFlow = (flow: Flow, ctx: CanvasRenderingContext2D) => {
  if (flow.back) {
    Flow.prototype.draw.call(flow, ctx);
    return;
  }
  const { stroke, createLinearGradient } = ctx;
  let edge: CanvasGradient | undefined;
  ctx.createLinearGradient = (...args) => {
    const gradients = createFlowGradients(ctx, createLinearGradient, args);
    edge = gradients.edge;
    return gradients.fill;
  };
  ctx.stroke = () => {
    if (!edge) return;
    ctx.closePath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = edge;
    Reflect.apply(stroke, ctx, []);
  };
  try {
    Flow.prototype.draw.call(flow, ctx);
  } finally {
    ctx.stroke = stroke;
    ctx.createLinearGradient = createLinearGradient;
  }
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
