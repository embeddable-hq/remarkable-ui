import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SankeyChart } from './SankeyChart';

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

const MOCK_DATA = {
  datasets: [
    {
      data: [
        { from: 'A', to: 'B', flow: 30 },
        { from: 'A', to: 'C', flow: 20 },
      ],
    },
  ],
};

describe('SankeyChart', () => {
  describe('rendering', () => {
    it('renders the chart canvas', () => {
      render(<SankeyChart data={MOCK_DATA} />);

      expect(screen.getByTestId('sankey-chart')).toBeInTheDocument();
    });
  });

  describe('onClick', () => {
    it('calls onClick with the event and chartRef', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();

      render(<SankeyChart data={MOCK_DATA} onClick={handleClick} />);

      await user.click(screen.getByTestId('sankey-chart'));

      expect(handleClick).toHaveBeenCalledWith({
        event: expect.objectContaining({ type: 'click' }),
        elementAtEvent: [],
        elementsAtEvent: [],
        datasetAtEvent: [],
      });
    });

    it('does not throw when onClick is not provided', async () => {
      const user = userEvent.setup();

      render(<SankeyChart data={MOCK_DATA} />);

      await expect(user.click(screen.getByTestId('sankey-chart'))).resolves.not.toThrow();
    });
  });
});
