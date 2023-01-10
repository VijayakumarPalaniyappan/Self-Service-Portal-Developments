import React from 'react';
import { Doughnut, Bar, HorizontalBar, Line } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import Legends from '../Legends/index';

const Charter = (props) => {
  // console.log(props);
  // console.log(ChartDataLabels);
  const { type, symbol, title, displayLegend, result, element } = props;

  let chartInfo =
    (result && result[element.name]) ||
    (result &&
      element.responseFrom &&
      result[element.responseFrom] &&
      result[element.responseFrom][element.name]) ||
    element.chartData ||
    [];

  const ChartTypeComponent = {
    Doughnut: Doughnut,
    Bar: Bar,
    Line: Line,
    HorizontalBar: HorizontalBar,
  }[type];

  //If we remove from  plugins={ChartDataLabels} the warning is fixed
  return (
    <div className="row">
      <div className={`${props.element?.config?.chartPlacement || 'col-12'}`}>
        {chartInfo && (
          <ChartTypeComponent

            data={chartInfo}
            options={{
              datalables: {
                formatter: (val) => {
                  return val + symbol;
                },
                font: {
                  size: 10,
                },
                color: '#FFFFFF',
                display: false,
              },
              responsive: true,
              maintainAspectRatio: false,
              layout: {},
              legend: {
                display: false,
              },
            }}
          />
        )}
      </div>
      <div className={`${props.element?.config?.legendsPlacement || 'col-12'}`}>
        {' '}
        {displayLegend && <Legends data={chartInfo} {...props} />}{' '}
      </div>
    </div>
  );
};

Charter.defaultProps = {
  displayLegend: true,
};

export default Charter;
