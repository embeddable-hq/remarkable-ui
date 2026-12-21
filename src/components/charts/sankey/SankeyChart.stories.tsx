import type { Meta, StoryObj } from '@storybook/react-webpack5';

import { SankeyChart } from './SankeyChart';
import { sankeyDataMock } from './sankey.mock';
import { decoratorsResizeCard, decoratorsSquare } from '../../../storybook.constants';

const meta = {
  title: 'Charts/SankeyChart',
  component: SankeyChart,
  args: {
    data: sankeyDataMock,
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
