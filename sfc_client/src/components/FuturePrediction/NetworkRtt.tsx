import { useState } from "react";

import Sidebar from "../SideBar";
import ScrollableDropdown from "../Common/ScrollableDropdown";
import MultiLineChart from "../Common/MultiLineChart";

import "../../assets/css/NetworkRtt.css";
import DateTimeSlider from "../Common/DateTimeSlider";

const fastapi_project_url = 'http://127.0.0.1:5100';


const fetchRttPredictionData = async (
  circuit_id: number, startTrainingDate: string, endTrainingDate: string
) => {
  const apiUrl = `${fastapi_project_url}/prediction/network_rtt_prediction?circuit_id=${circuit_id}&next_hours=168&target_att=maxrtt_avg&hour_ahead=24&start_date=${startTrainingDate}&end_date=${endTrainingDate}`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const network_rtt_prediction_data = await response.json();
    return network_rtt_prediction_data;
  } catch (error: any) {
    throw new Error(`Error fetching data from the API: ${error.message}`);
  }
};


function NetworkRTT() {

  const optionsCircuitID = [
    { key: "10723", value: "10723" },
    { key: "10799", value: "10799" },
    { key: "10855", value: "10855" },
  ];

  const [selectedCircuitID, setSelectedCircuitID] = useState<
    { key: string; value: string } | undefined
  >({ key: optionsCircuitID[0].key, value: optionsCircuitID[0].value });

  const [lineChartLabel, setLineChartLabel] = useState<string[]>([]);
  const [lineChartDataActual, setLineChartDataActual] = useState<number[]>([]);
  const [lineChartDataPredicted, setLineChartDataPredicted] = useState<number[]>([]);

  const [startTrainingDate, setStartTrainingDate] = useState<string>('2023-11-11');
  const [endTrainingDate, setEndTrainingDate] = useState<string>('2024-04-25');

  const handleSelectedCircuitID = async (optionsCircuitID: {
    key: string;
    value: string;
  }) => {
    setSelectedCircuitID(optionsCircuitID);
  };

  const handleShowPrediction = async () => {
    try {
      const rtt_PredictionApiData = await fetchRttPredictionData(Number(selectedCircuitID?.key), startTrainingDate, endTrainingDate);
      const predictionData = rtt_PredictionApiData["prediction_values"];

      const chartLabels = predictionData.map((item: any) => item.date_time);
      const lineChartDataActual = predictionData.map((item: any) => item.actual_rtt);
      const lineChartDataPredicted = predictionData.map((item: any) => item.predicted_rtt);

      setLineChartLabel(chartLabels);
      setLineChartDataActual(lineChartDataActual);
      setLineChartDataPredicted(lineChartDataPredicted);
      
    } catch (error: any) {
      console.error(error.message);
    }
  };

  const handleTrainingDateRangeChange = (start: string, end: string) => {
    setStartTrainingDate(start);
    setEndTrainingDate(end);
  };

  const chartData = {
    labels: lineChartLabel,
    datasets: [
      {
        label: 'Actual',
        data: lineChartDataActual,
        borderColor: "#BCF5FF",
        fill: true,
      },
      {
        label: 'Predicted',
        data: lineChartDataPredicted,
        borderColor: "#db7093",
        fill: true,
      },
    ],
  };

  return (
    <div>
      <Sidebar />

      <div className="mainBody">
        <h5>Network RTT Prediction</h5>

        <div className="inputNetworkRtt">
          <div className="selectCircuitIdDropdown">
            Circuit ID :
            <ScrollableDropdown
              options={optionsCircuitID}
              onSelect={handleSelectedCircuitID}
            />
          </div>
          
          <DateTimeSlider onDateRangeChange={handleTrainingDateRangeChange} />

          <button
            onClick={handleShowPrediction}
            className="btn btn-primary weButton "
          >
            Show Prediction{" "}
          </button>
        </div>

        <div className="outputRttPredictionSection">
          <MultiLineChart data={chartData} />
        </div>

      </div>
    </div>
  );
}

export default NetworkRTT;
