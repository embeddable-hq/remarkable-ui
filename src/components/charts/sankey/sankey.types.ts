import 'chartjs-chart-sankey';
import { ChartData, ChartOptions } from 'chart.js';
import { ChartClickArgs } from '../charts.types';

export type SankeyChartConfigurationProps = {
  showTooltips?: boolean;
  showValueLabels?: boolean;
};

export type BaseSankeyChartProps = {
  data: ChartData<'sankey'>;
  options?: Partial<ChartOptions<'sankey'>>;
  onClick?: (args: ChartClickArgs) => void;
} & SankeyChartConfigurationProps;
