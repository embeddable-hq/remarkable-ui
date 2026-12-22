import type { Plugin } from 'chart.js';
import { color } from 'chart.js/helpers';
import { Flow } from 'chartjs-chart-sankey';

export const SANKEY_FLOW_END_FADE = 0.15;

const withSolidEnds = (gradient: CanvasGradient) => {
  const addColorStop = gradient.addColorStop.bind(gradient);
  gradient.addColorStop = (offset, value) => {
    const solid = color(value).alpha(1).rgbString() ?? value;
    if (offset === 0) {
      addColorStop(0, solid);
      addColorStop(SANKEY_FLOW_END_FADE, value);
    } else if (offset === 1) {
      addColorStop(1 - SANKEY_FLOW_END_FADE, value);
      addColorStop(1, solid);
    } else {
      addColorStop(offset, value);
    }
  };
  return gradient;
};

export const drawSankeyFlow = (flow: Flow, ctx: CanvasRenderingContext2D) => {
  const { stroke, createLinearGradient } = ctx;
  if (!flow.back) ctx.stroke = () => undefined;
  ctx.createLinearGradient = (...args) => withSolidEnds(createLinearGradient.apply(ctx, args));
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
