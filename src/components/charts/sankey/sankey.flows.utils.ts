import type { Plugin } from 'chart.js';
import { color } from 'chart.js/helpers';
import { Flow, NodeElement } from 'chartjs-chart-sankey';

export const SANKEY_FLOW_END_FADE = 0.15;

type NodeRect = Pick<NodeElement, 'x' | 'y' | 'width' | 'height'>;
type FlowNodes = { from?: NodeRect; to?: NodeRect };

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

const getNodeEndsClip = (flow: Flow, { from, to }: FlowNodes) => {
  const clip = new Path2D();
  const vertical = flow.options.orientation === 'vertical';
  const fade = SANKEY_FLOW_END_FADE * (vertical ? flow.y2 - flow.y : flow.x2 - flow.x);
  if (from) {
    if (vertical) clip.rect(from.x, from.y, from.width, flow.y + fade - from.y);
    else clip.rect(from.x, from.y, flow.x + fade - from.x, from.height);
  }
  if (to) {
    if (vertical) clip.rect(to.x, flow.y2 - fade, to.width, to.y + to.height - flow.y2 + fade);
    else clip.rect(flow.x2 - fade, to.y, to.x + to.width - flow.x2 + fade, to.height);
  }
  return clip;
};

export const drawSankeyFlow = (flow: Flow, ctx: CanvasRenderingContext2D, nodes: FlowNodes) => {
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
    if (!edge || flow.progress !== 1) return;
    ctx.save();
    ctx.clip(getNodeEndsClip(flow, nodes));
    ctx.closePath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = edge;
    Reflect.apply(stroke, ctx, []);
    ctx.restore();
  };
  try {
    Flow.prototype.draw.call(flow, ctx);
  } finally {
    ctx.stroke = stroke;
    ctx.createLinearGradient = createLinearGradient;
  }
};

const styledFlows = new WeakSet<Flow>();
const nodesByFlow = new WeakMap<Flow, FlowNodes>();

export const sankeyFlowStylePlugin: Plugin<'sankey'> = {
  id: 'sankeyFlowStyle',
  beforeDatasetDraw: (_chart, { meta }) => {
    const nodeElements = (meta as { nodes?: unknown[] }).nodes ?? [];
    const nodes = new Map<string, NodeRect>();
    for (const node of nodeElements) {
      if (node instanceof NodeElement && node.node) nodes.set(node.node.key, node);
    }
    for (const element of meta.data) {
      if (!(element instanceof Flow)) continue;
      nodesByFlow.set(element, {
        from: element.from && nodes.get(element.from.key),
        to: element.to && nodes.get(element.to.key),
      });
      if (!styledFlows.has(element)) {
        styledFlows.add(element);
        element.draw = (ctx) => drawSankeyFlow(element, ctx, nodesByFlow.get(element) ?? {});
      }
    }
  },
};
