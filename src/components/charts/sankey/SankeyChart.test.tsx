import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SankeyChart } from './SankeyChart';
import { sankeyDataMock } from './sankey.mock';

vi.mock('react-chartjs-2', async () => {
  const { forwardRef } = await import('react');
  return {
    Chart: forwardRef(
      (
        props: { onClick?: React.MouseEventHandler<HTMLCanvasElement> },
        ref: React.Ref<HTMLCanvasElement>,
      ) => <canvas data-testid="sankey-chart" onClick={props.onClick} ref={ref} />,
    ),
    getElementAtEvent: vi.fn(() => []),
    getElementsAtEvent: vi.fn(() => []),
    getDatasetAtEvent: vi.fn(() => []),
  };
});

describe('SankeyChart', () => {
  it('renders the chart canvas', () => {
    render(<SankeyChart data={sankeyDataMock} />);

    expect(screen.getByTestId('sankey-chart')).toBeInTheDocument();
  });

  it('calls onClick with the chart click args', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<SankeyChart data={sankeyDataMock} onClick={handleClick} />);
    await user.click(screen.getByTestId('sankey-chart'));

    expect(handleClick).toHaveBeenCalledWith({
      event: expect.objectContaining({ type: 'click' }),
      elementAtEvent: [],
      elementsAtEvent: [],
      datasetAtEvent: [],
    });
  });
});
