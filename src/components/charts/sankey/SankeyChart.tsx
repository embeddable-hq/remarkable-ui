import { FC, useRef } from 'react';
import { Chart } from 'react-chartjs-2';
import { Chart as ChartJS, LinearScale, Tooltip } from 'chart.js';
import { Flow, NodeElement, SankeyController } from 'chartjs-chart-sankey';
import { mergician } from 'mergician';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { buildChartjsOnClick } from '../chartjs.utils';
import { useChartFontsReady } from '../../../hooks/useChartFontsReady.hook';
import { getSankeyChartData, getSankeyChartOptions, getSankeyChartPlugins } from './sankey.utils';
import { BaseSankeyChartProps } from './sankey.types';
import styles from '../charts.module.css';

ChartJS.register(SankeyController, Flow, NodeElement, LinearScale, Tooltip, ChartDataLabels);

export type SankeyChartProps = BaseSankeyChartProps;

export const SankeyChart: FC<SankeyChartProps> = ({
  data,
  options = {},
  onClick,
  showTooltips = true,
  showValueLabels = false,
}) => {
  const chartRef = useRef(null);
  useChartFontsReady(chartRef);
  const sankeyData = getSankeyChartData(data);
  const sankeyOptions = mergician(
    getSankeyChartOptions({
      showTooltips,
      showValueLabels,
    }),
    options,
  );

  return (
    <div className={styles.chartContainer}>
      <Chart
        ref={chartRef}
        type="sankey"
        data={sankeyData}
        options={sankeyOptions}
        plugins={getSankeyChartPlugins()}
        onClick={buildChartjsOnClick(chartRef, onClick)}
      />
    </div>
  );
};
