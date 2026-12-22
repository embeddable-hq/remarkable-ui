import { describe, expect, it, vi } from 'vitest';
import type { Chart } from 'chart.js';
import { Flow } from 'chartjs-chart-sankey';
import { drawSankeyFlow, SANKEY_FLOW_END_FADE, sankeyFlowStylePlugin } from './sankey.flows.utils';

const createFlow = (props: object): Flow =>
  Object.assign(Object.create(Flow.prototype), {
    x: 0,
    y: 0,
    x2: 100,
    y2: 0,
    width: 0,
    height: 20,
    progress: 1,
    back: false,
    options: {
      alpha: 0.6,
      colorMode: 'gradient',
      colorFrom: '#ff0000',
      colorTo: '#0000ff',
      flowColor: null,
      orientation: 'horizontal',
      flowLabels: { display: false },
    },
    ...props,
  });

const createContext = () => {
  const stops: [number, string][] = [];
  const gradient = {
    addColorStop: vi.fn((offset: number, value: string) => stops.push([offset, value])),
  };
  const stroke = vi.fn();
  const ctx = new Proxy(
    { stroke, createLinearGradient: vi.fn(() => gradient) } as Record<string, unknown>,
    { get: (target, key: string) => (key in target ? target[key] : (target[key] = vi.fn())) },
  ) as unknown as CanvasRenderingContext2D;
  return { ctx, stroke, stops };
};

describe('drawSankeyFlow', () => {
  it('fills a forward flow without the plugin border', () => {
    const { ctx, stroke } = createContext();

    drawSankeyFlow(createFlow({}), ctx);

    expect(stroke).not.toHaveBeenCalled();
    expect(ctx.fill).toHaveBeenCalled();
    expect(ctx.stroke).toBe(stroke);
  });

  it('keeps the stroke of a back flow, which is its band', () => {
    const { ctx, stroke } = createContext();

    drawSankeyFlow(
      createFlow({ back: true, route: { points: [{ u: 0, w: 0 }], t: 4, radius: 2 } }),
      ctx,
    );

    expect(stroke).toHaveBeenCalled();
  });

  it('fades the gradient from the solid node colors into the flow color', () => {
    const { ctx, stops } = createContext();

    drawSankeyFlow(createFlow({}), ctx);

    expect(stops).toEqual([
      [0, 'rgb(255, 0, 0)'],
      [SANKEY_FLOW_END_FADE, 'rgba(255, 0, 0, 0.6)'],
      [1 - SANKEY_FLOW_END_FADE, 'rgba(0, 0, 255, 0.6)'],
      [1, 'rgb(0, 0, 255)'],
    ]);
  });
});

describe('sankeyFlowStylePlugin', () => {
  it('replaces the draw of each flow once and leaves other elements alone', () => {
    const flow = createFlow({});
    const nodeDraw = vi.fn();
    const node = { draw: nodeDraw };
    const args = { meta: { data: [flow, node] } };
    const before = sankeyFlowStylePlugin.beforeDatasetDraw!;

    before.call(sankeyFlowStylePlugin, {} as Chart<'sankey'>, args as never, {});
    const draw = flow.draw;
    before.call(sankeyFlowStylePlugin, {} as Chart<'sankey'>, args as never, {});

    expect(Object.prototype.hasOwnProperty.call(flow, 'draw')).toBe(true);
    expect(flow.draw).toBe(draw);
    expect(node.draw).toBe(nodeDraw);
  });
});
