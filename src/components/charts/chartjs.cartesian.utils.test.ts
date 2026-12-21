import { Chart } from 'chart.js';
import { describe, expect, it, vi } from 'vitest';
import { fitTickLabelsToWidth, getChartPointClicked } from './chartjs.cartesian.utils';

describe('getChartPointClicked', () => {
  it('returns undefined when chart is not found', () => {
    vi.spyOn(Chart, 'getChart').mockReturnValue(undefined);
    const event = { nativeEvent: new Event('click') } as React.MouseEvent<HTMLCanvasElement>;

    expect(getChartPointClicked(event)).toBeUndefined();
  });

  it('returns datasetIndex and index of the first clicked element', () => {
    const getElementsAtEventForMode = vi.fn(() => [{ datasetIndex: 1, index: 3 }]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    vi.spyOn(Chart, 'getChart').mockReturnValue({ getElementsAtEventForMode } as any);
    const event = { nativeEvent: new Event('click') } as React.MouseEvent<HTMLCanvasElement>;

    const result = getChartPointClicked(event);

    expect(result).toEqual({ datasetIndex: 1, index: 3 });
  });

  it('returns undefined when no elements are at the click position', () => {
    const getElementsAtEventForMode = vi.fn(() => []);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    vi.spyOn(Chart, 'getChart').mockReturnValue({ getElementsAtEventForMode } as any);
    const event = { nativeEvent: new Event('click') } as React.MouseEvent<HTMLCanvasElement>;

    const result = getChartPointClicked(event);

    expect(result).toBeUndefined();
  });
});

describe('fitTickLabelsToWidth', () => {
  type ScaleOptions = {
    title?: string | string[];
    fontSizes?: number[];
    padding?: number;
    tickLength?: number;
  };

  const makeScale = (labels: unknown[], maxWidth: number, options: ScaleOptions = {}) =>
    ({
      maxWidth,
      ticks: labels.map((label) => ({ label })),
      chart: { options: { font: { family: 'sans-serif', size: 12 } } },
      getContext: (index: number) => ({ index }),
      options: {
        ticks: {
          padding: options.padding ?? 0,
          setContext: ({ index }: { index: number }) => ({
            font: { size: options.fontSizes?.[index] },
          }),
        },
        title: {
          display: options.title !== undefined,
          text: options.title,
          font: { lineHeight: 1, size: 20 },
          padding: 0,
        },
        grid: { drawTicks: options.tickLength !== undefined, tickLength: options.tickLength },
      },
      ctx: {
        save: () => {},
        restore: () => {},
        font: '',
        measureText(this: { font: string }, text: string) {
          return { width: text.length * (/\b5px/.test(this.font) ? 5 : 10) };
        },
      },
    }) as unknown as Parameters<typeof fitTickLabelsToWidth>[0];

  const fit = (labels: unknown[], maxWidth: number, options?: ScaleOptions) => {
    const scale = makeScale(labels, maxWidth, options);
    fitTickLabelsToWidth(scale);
    return scale.ticks.map((tick) => tick.label);
  };

  it('keeps labels that fit', () => {
    expect(fit(['Short'], 100)).toEqual(['Short']);
  });

  it('truncates labels wider than the axis with an ellipsis', () => {
    expect(fit(['Automate parts of my workflow'], 100)).toEqual(['Automate…']);
  });

  it('removes trailing spaces before the ellipsis', () => {
    expect(fit(['Hello world'], 70)).toEqual(['Hello…']);
  });

  it('returns only an ellipsis when no character fits', () => {
    expect(fit(['Automate'], 5)).toEqual(['…']);
  });

  it('leaves room for the tick padding and tick marks', () => {
    expect(fit(['Automate parts'], 100, { padding: 5, tickLength: 10 })).toEqual(['Automat…']);
  });

  it('leaves room for the axis title', () => {
    expect(fit(['Automate parts'], 100, { title: 'Title' })).toEqual(['Automat…']);
  });

  it('leaves room for every line of a multi-line axis title', () => {
    expect(fit(['Automate parts'], 100, { title: ['Track', 'and album'] })).toEqual(['Autom…']);
  });

  it('leaves multi-line labels unchanged', () => {
    const label = ['Automate parts', 'of my workflow'];
    expect(fit([label], 50)).toEqual([label]);
  });

  it('measures each label with its own tick font', () => {
    expect(fit(['Automate parts', 'Automate parts'], 100, { fontSizes: [20, 5] })).toEqual([
      'Automate…',
      'Automate parts',
    ]);
  });

  it('does not split emoji or other astral characters', () => {
    expect(fit(['Hi 😀😀😀😀😀'], 90)).toEqual(['Hi 😀😀…']);
  });
});
