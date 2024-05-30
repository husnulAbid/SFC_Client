import React from "react";
import { Line } from "react-chartjs-2";
import "../../assets/css/MultiLineChart.css";

import { Chart } from 'chart.js';
import annotationPlugin from 'chartjs-plugin-annotation';

Chart.register(annotationPlugin);

type MultiLineChartProps = {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      fill: boolean;
    }[];
  };
};

const MultiLineChart: React.FC<MultiLineChartProps> = ({ data }) => {
  const options = {
    scales: {
      x: {
        title: {
          display: true,
          text: 'DateTime' as string,
          color: 'white',
        },
        ticks:{
          color: 'white'
        }
      },
      y: {
        title: {
          display: true,
          text: 'RTT (μs)' as string,
          color: 'white',
        },
        ticks:{
          color: 'white'
        }
      },
      
    },    
    plugins: {
      legend: {
        display: false,
      },
      annotation: {
        drawTime: "afterDraw" as const,
        annotations: [],
      },
    },
    
  };

  return (
    <div className="multi-line-chart-container">
      <h6>Actual vs Predicted RTT Values</h6>

      <div className="mult-line-chart">
        <Line data={data} options={options}/>
      </div>
    </div>
  );
};

export default MultiLineChart;
