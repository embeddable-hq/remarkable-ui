import { describe, expect, it, vi } from 'vitest';
import type { Chart } from 'chart.js';
import { Flow, NodeElement } from 'chartjs-chart-sankey';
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

class Path2DStub {
  rects: number[][] = [];
  rect(...args: number[]) {
    this.rects.push(args);
  }
}
vi.stubGlobal('Path2D', Path2DStub);

const createNode = (x: number, y: number, height: number) =>
  Object.assign(new NodeElement(), { x, y, width: 10, height });

const nodes = { from: createNode(-10, -5, 40), to: createNode(100, -5, 40) };

const createContext = () => {
  const gradients: [number, string][][] = [];
  const objects: object[] = [];
  const calls: string[] = [];
  const stroke = vi.fn(function (this: CanvasRenderingContext2D) {
    calls.push(`stroke ${this.lineWidth} ${objects.indexOf(this.strokeStyle as object)}`);
  });
  const createLinearGradient = vi.fn(() => {
    const stops: [number, string][] = [];
    const gradient = {
      addColorStop: (offset: number, value: string) => stops.push([offset, value]),
    };
    gradients.push(stops);
    objects.push(gradient);
    return gradient;
  });
  const clips: Path2DStub[] = [];
  const clip = vi.fn((path: Path2DStub) => {
    clips.push(path);
    calls.push('clip');
  });
  const ctx = new Proxy({ stroke, createLinearGradient, clip } as Record<string, unknown>, {
    get: (target, key: string) =>
      key in target ? target[key] : (target[key] = vi.fn(() => calls.push(key))),
    set: (target, key: string, value) => {
      target[key] = value;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
  return { ctx, stroke, createLinearGradient, gradients, calls, clips };
};

describe('drawSankeyFlow', () => {
  it('fades the fill from the solid node colors into the flow color', () => {
    const { ctx, gradients } = createContext();

    drawSankeyFlow(createFlow({}), ctx, nodes);

    expect(gradients[0]).toEqual([
      [0, 'rgb(255, 0, 0)'],
      [SANKEY_FLOW_END_FADE, 'rgba(255, 0, 0, 0.6)'],
      [1, 'rgb(0, 0, 255)'],
      [1 - SANKEY_FLOW_END_FADE, 'rgba(0, 0, 255, 0.6)'],
    ]);
  });

  it('outlines the band at its solid ends, inside the node height only', () => {
    const { ctx, gradients, calls, clips } = createContext();

    drawSankeyFlow(createFlow({}), ctx, nodes);

    expect(gradients[1]).toEqual([
      [0, 'rgb(255, 0, 0)'],
      [SANKEY_FLOW_END_FADE, 'rgba(255, 0, 0, 0)'],
      [1, 'rgb(0, 0, 255)'],
      [1 - SANKEY_FLOW_END_FADE, 'rgba(0, 0, 255, 0)'],
    ]);
    expect(clips[0]!.rects).toEqual([
      [-10, -5, 25, 40],
      [85, -5, 25, 40],
    ]);
    expect(calls).toEqual(
      expect.arrayContaining(['save', 'clip', 'closePath', 'stroke 1 1', 'restore']),
    );
    expect(calls.indexOf('clip')).toBeLessThan(calls.indexOf('stroke 1 1'));
    expect(calls.indexOf('stroke 1 1')).toBeLessThan(calls.lastIndexOf('fill'));
  });

  it('turns the clip for a vertical flow', () => {
    const { ctx, clips } = createContext();
    const flow = createFlow({ x2: 0, y2: 100, width: 20, height: 0 });
    flow.options.orientation = 'vertical';
    const vertical = {
      from: Object.assign(new NodeElement(), { x: -5, y: -10, width: 40, height: 10 }),
      to: Object.assign(new NodeElement(), { x: -5, y: 100, width: 40, height: 10 }),
    };

    drawSankeyFlow(flow, ctx, vertical);

    expect(clips[0]!.rects).toEqual([
      [-5, -10, 40, 25],
      [-5, 85, 40, 25],
    ]);
  });

  it('skips the outline while the flow grows in', () => {
    const { ctx, stroke } = createContext();

    drawSankeyFlow(createFlow({ progress: 0.5 }), ctx, nodes);

    expect(stroke).not.toHaveBeenCalled();
  });

  it('leaves a flow without a gradient as a plain fill', () => {
    const { ctx, stroke } = createContext();
    const flow = createFlow({});
    flow.options.colorMode = 'from';

    drawSankeyFlow(flow, ctx, nodes);

    expect(stroke).not.toHaveBeenCalled();
    expect(ctx.fill).toHaveBeenCalled();
  });

  it('draws a back flow as the plugin does', () => {
    const { ctx, stroke, createLinearGradient } = createContext();

    drawSankeyFlow(
      createFlow({ back: true, route: { points: [{ u: 0, w: 0 }], t: 4, radius: 2 } }),
      ctx,
      nodes,
    );

    expect(stroke).toHaveBeenCalled();
    expect(ctx.stroke).toBe(stroke);
    expect(ctx.createLinearGradient).toBe(createLinearGradient);
  });

  it('restores the canvas methods after drawing', () => {
    const { ctx, stroke, createLinearGradient } = createContext();

    drawSankeyFlow(createFlow({}), ctx, nodes);

    expect(ctx.stroke).toBe(stroke);
    expect(ctx.createLinearGradient).toBe(createLinearGradient);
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

  it('clips the outline to the nodes of the flow', () => {
    const from = Object.assign(createNode(-10, -5, 40), { node: { key: 'A' } });
    const to = Object.assign(createNode(100, -5, 40), { node: { key: 'B' } });
    const flow = createFlow({ from: { key: 'A' }, to: { key: 'B' } });
    const { ctx, clips } = createContext();

    sankeyFlowStylePlugin.beforeDatasetDraw!.call(
      sankeyFlowStylePlugin,
      {} as Chart<'sankey'>,
      { meta: { data: [flow], nodes: [from, to] } } as never,
      {},
    );
    flow.draw(ctx);

    expect(clips[0]!.rects).toEqual([
      [-10, -5, 25, 40],
      [85, -5, 25, 40],
    ]);
  });
});
