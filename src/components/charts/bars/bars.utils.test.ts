import { describe, expect, it } from 'vitest';
import { fitTickLabelsToWidth, getBarChartData, getBarChartOptions } from './bars.utils';

describe('getBarChartData', () => {
  it('preserves labels and dataset data', () => {
    const data = {
      labels: ['Jan', 'Feb', 'Mar'],
      datasets: [{ label: 'Revenue', data: [10, 20, 30] }],
    };

    const result = getBarChartData(data);

    expect(result.labels).toEqual(['Jan', 'Feb', 'Mar']);
    expect(result.datasets[0]?.label).toBe('Revenue');
    expect(result.datasets[0]?.data).toEqual([10, 20, 30]);
  });

  it('assigns backgroundColor and borderColor to datasets', () => {
    const data = { labels: [], datasets: [{ data: [1, 2] }] };

    const result = getBarChartData(data);

    expect(result.datasets[0]?.backgroundColor).toBeDefined();
    expect(result.datasets[0]?.borderColor).toBeDefined();
  });

  it('preserves an explicit backgroundColor set on the dataset', () => {
    const data = {
      labels: [],
      datasets: [{ data: [1], backgroundColor: '#custom' as unknown as string }],
    };

    const result = getBarChartData(data);

    expect(result.datasets[0]?.backgroundColor).toBe('#custom');
  });

  it('handles multiple datasets with separate color assignments', () => {
    const data = {
      labels: ['A'],
      datasets: [{ data: [1] }, { data: [2] }],
    };

    const result = getBarChartData(data);

    expect(result.datasets).toHaveLength(2);
  });

  it('returns an empty datasets array when input has no datasets', () => {
    const data = { labels: ['A'], datasets: [] };

    const result = getBarChartData(data);

    expect(result.datasets).toHaveLength(0);
  });
});

describe('getBarChartOptions', () => {
  describe('orientation', () => {
    it('sets indexAxis to "x" for vertical charts (horizontal: false)', () => {
      const options = getBarChartOptions({ horizontal: false });

      expect(options.indexAxis).toBe('x');
    });

    it('sets indexAxis to "y" for horizontal charts', () => {
      const options = getBarChartOptions({ horizontal: true });

      expect(options.indexAxis).toBe('y');
    });
  });

  describe('legend and tooltip', () => {
    it('shows the legend when showLegend is true', () => {
      const options = getBarChartOptions({ showLegend: true });

      expect(options.plugins?.legend?.display).toBe(true);
    });

    it('hides the legend when showLegend is false', () => {
      const options = getBarChartOptions({ showLegend: false });

      expect(options.plugins?.legend?.display).toBe(false);
    });

    it('enables tooltips when showTooltips is true', () => {
      const options = getBarChartOptions({ showTooltips: true });

      expect(options.plugins?.tooltip?.enabled).toBe(true);
    });

    it('disables tooltips when showTooltips is false', () => {
      const options = getBarChartOptions({ showTooltips: false });

      expect(options.plugins?.tooltip?.enabled).toBe(false);
    });
  });

  describe('scale type', () => {
    it('uses logarithmic y scale when showLogarithmicScale is true (vertical)', () => {
      const options = getBarChartOptions({ showLogarithmicScale: true });

      expect(options.scales?.y?.type).toBe('logarithmic');
    });

    it('uses linear y scale by default (vertical)', () => {
      const options = getBarChartOptions({ showLogarithmicScale: false });

      expect(options.scales?.y?.type).toBe('linear');
    });

    it('uses logarithmic x scale when showLogarithmicScale is true (horizontal)', () => {
      const options = getBarChartOptions({ horizontal: true, showLogarithmicScale: true });

      expect(options.scales?.x?.type).toBe('logarithmic');
    });
  });

  describe('stacking', () => {
    it('stacks x and y axes when stacked is true', () => {
      const options = getBarChartOptions({ stacked: true });

      expect(options.scales?.x?.stacked).toBe(true);
      expect(options.scales?.y?.stacked).toBe(true);
    });

    it('does not stack when stacked is false', () => {
      const options = getBarChartOptions({ stacked: false });

      expect(options.scales?.x?.stacked).toBe(false);
      expect(options.scales?.y?.stacked).toBe(false);
    });
  });

  describe('axis range (vertical)', () => {
    it('sets y scale min when yAxisRangeMin is provided', () => {
      const options = getBarChartOptions({ yAxisRangeMin: 10 });

      expect(options.scales?.y?.min).toBe(10);
    });

    it('sets y scale max when yAxisRangeMax is provided', () => {
      const options = getBarChartOptions({ yAxisRangeMax: 200 });

      expect(options.scales?.y?.max).toBe(200);
    });
  });

  describe('axis labels', () => {
    it('displays x axis title when xAxisLabel is provided', () => {
      const options = getBarChartOptions({ xAxisLabel: 'Month' });

      expect(options.scales?.x?.title?.display).toBe(true);
      expect(options.scales?.x?.title?.text).toBe('Month');
    });

    it('hides x axis title when xAxisLabel is not provided', () => {
      const options = getBarChartOptions({});

      expect(options.scales?.x?.title?.display).toBe(false);
    });

    it('displays y axis title when yAxisLabel is provided', () => {
      const options = getBarChartOptions({ yAxisLabel: 'Revenue' });

      expect(options.scales?.y?.title?.display).toBe(true);
      expect(options.scales?.y?.title?.text).toBe('Revenue');
    });
  });

  describe('base options', () => {
    it('sets responsive to true', () => {
      const options = getBarChartOptions({});

      expect(options.responsive).toBe(true);
    });

    it('sets maintainAspectRatio to false', () => {
      const options = getBarChartOptions({});

      expect(options.maintainAspectRatio).toBe(false);
    });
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

  it('is set on the y axis of horizontal bar charts', () => {
    const options = getBarChartOptions({ horizontal: true });
    expect(options.scales?.y?.afterTickToLabelConversion).toBe(fitTickLabelsToWidth);
  });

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

  it('finds the cut point with a logarithmic number of measurements', () => {
    const scale = makeScale(['a'.repeat(10000)], 100);
    const ctx = scale.ctx as unknown as { measureText: (text: string) => { width: number } };
    const measureText = ctx.measureText.bind(ctx);
    let calls = 0;
    ctx.measureText = (text) => {
      calls += 1;
      return measureText(text);
    };
    fitTickLabelsToWidth(scale);
    expect(scale.ticks[0]!.label).toBe(`${'a'.repeat(9)}…`);
    expect(calls).toBeLessThan(20);
  });
});
