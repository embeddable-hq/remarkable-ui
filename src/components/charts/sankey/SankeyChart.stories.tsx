import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { SankeyChart } from './SankeyChart';
import { decoratorsResizeCard, decoratorsSquare } from '../../../storybook.constants';

const data = {
  datasets: [
    {
      data: [
        { from: 'Organic', to: 'Sign up', flow: 40 },
        { from: 'Paid', to: 'Sign up', flow: 25 },
        { from: 'Referral', to: 'Sign up', flow: 15 },
        { from: 'Organic', to: 'Bounce', flow: 30 },
        { from: 'Paid', to: 'Bounce', flow: 20 },
        { from: 'Sign up', to: 'Trial', flow: 50 },
        { from: 'Sign up', to: 'Churn', flow: 30 },
        { from: 'Trial', to: 'Paid plan', flow: 20 },
      ],
    },
  ],
};

const meta = {
  title: 'Charts/SankeyChart',
  component: SankeyChart,
  args: {
    data,
    showTooltips: true,
    showValueLabels: false,
  },
} satisfies Meta<typeof SankeyChart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: decoratorsSquare,
};

export const ValueLabels: Story = {
  args: { showValueLabels: true },
  decorators: decoratorsSquare,
};

export const Resize: Story = {
  decorators: decoratorsResizeCard,
};
