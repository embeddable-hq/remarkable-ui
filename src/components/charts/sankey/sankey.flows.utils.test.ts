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
  const ctx = new Proxy({ stroke, createLinearGradient } as Record<string, unknown>, {
    get: (target, key: string) =>
      key in target ? target[key] : (target[key] = vi.fn(() => calls.push(key))),
    set: (target, key: string, value) => {
      target[key] = value;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
  return { ctx, stroke, createLinearGradient, gradients, calls };
};

describe('drawSankeyFlow', () => {
  it('fades the fill from the solid node colors into the flow color', () => {
    const { ctx, gradients } = createContext();

    drawSankeyFlow(createFlow({}), ctx);

    expect(gradients[0]).toEqual([
      [0, 'rgb(255, 0, 0)'],
      [SANKEY_FLOW_END_FADE, 'rgba(255, 0, 0, 0.6)'],
      [1, 'rgb(0, 0, 255)'],
      [1 - SANKEY_FLOW_END_FADE, 'rgba(0, 0, 255, 0.6)'],
    ]);
  });

  it('strokes the closed band only at its solid ends, to hide the seams next to the nodes', () => {
    const { ctx, gradients, calls } = createContext();

    drawSankeyFlow(createFlow({}), ctx);

    expect(gradients[1]).toEqual([
      [0, 'rgb(255, 0, 0)'],
      [SANKEY_FLOW_END_FADE, 'rgba(255, 0, 0, 0)'],
      [1, 'rgb(0, 0, 255)'],
      [1 - SANKEY_FLOW_END_FADE, 'rgba(0, 0, 255, 0)'],
    ]);
    expect(calls.slice(calls.indexOf('closePath'))).toEqual(
      expect.arrayContaining(['closePath', 'stroke 1 1']),
    );
    expect(calls.indexOf('closePath')).toBeLessThan(calls.indexOf('stroke 1 1'));
  });

  it('does not stroke a flow without a gradient', () => {
    const { ctx, stroke } = createContext();
    const flow = createFlow({});
    flow.options.colorMode = 'from';

    drawSankeyFlow(flow, ctx);

    expect(stroke).not.toHaveBeenCalled();
    expect(ctx.fill).toHaveBeenCalled();
  });

  it('draws a back flow as the plugin does', () => {
    const { ctx, stroke, createLinearGradient } = createContext();

    drawSankeyFlow(
      createFlow({ back: true, route: { points: [{ u: 0, w: 0 }], t: 4, radius: 2 } }),
      ctx,
    );

    expect(stroke).toHaveBeenCalled();
    expect(ctx.stroke).toBe(stroke);
    expect(ctx.createLinearGradient).toBe(createLinearGradient);
  });

  it('restores the canvas methods after drawing', () => {
    const { ctx, stroke, createLinearGradient } = createContext();

    drawSankeyFlow(createFlow({}), ctx);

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
});
