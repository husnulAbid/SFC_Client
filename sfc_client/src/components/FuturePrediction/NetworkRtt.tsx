import { FLASK_API_URL } from '../../constants';

import { useState } from "react";

import Sidebar from "../SideBar";
import ScrollableDropdown from "../Common/ScrollableDropdown";
import MultiLineChart from "../Common/MultiLineChart";

import "../../assets/css/NetworkRtt.css";
import DateTimeSlider from "../Common/DateTimeSlider";

const flask_api_project_url = FLASK_API_URL;


const fetchRttPredictionData = async (
  circuit_id: number, startTrainingDate: string, endTrainingDate: string, selectedTargetAttribute: string, selectedPredictAhead: Number, selectedShowResultFor: Number
) => {
  const apiUrl = `${flask_api_project_url}/prediction/network_rtt_prediction?circuit_id=${circuit_id}&next_hours=${selectedShowResultFor}&target_att=${selectedTargetAttribute}&hour_ahead=${selectedPredictAhead}&start_date=${startTrainingDate}&end_date=${endTrainingDate}`;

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
    { key: "10723", value: "119001" },
    { key: "10799", value: "119002" },
    { key: "10855", value: "119003" },
  ];

  const optionsTargetAttribute = [
    { key: "maxrtt_avg", value: "Max RTT Avg" },
    { key: "rttipdvmax_avg", value: "Max RTT IPDV Avg" },
  ];

  const optionsPredictAhead = [
    { key: "24", value: "24 hours" },
    { key: "6", value: "6 hours" },
    { key: "1", value: "1 hour" }
  ];

  const optionsShowResultFor = [
    { key: "168", value: "Next Week" },
    { key: "72", value: "Next 3 Days" },
    { key: "24", value: "Next Day" }
  ];

  const [selectedCircuitID, setSelectedCircuitID] = useState<
    { key: string; value: string } | undefined
  >({ key: optionsCircuitID[0].key, value: optionsCircuitID[0].value });

  const [selectedTargetAttribute, setSelectedTargetAttribute] = useState<
    { key: string; value: string } | undefined
  >({ key: optionsTargetAttribute[0].key, value: optionsTargetAttribute[0].value });

  const [selectedPredictAhead, setSelectedPredictAhead] = useState<
    { key: string; value: string } | undefined
  >({ key: optionsPredictAhead[0].key, value: optionsPredictAhead[0].value });

  const [selectedShowResultFor, setSelectedShowResultFor] = useState<
    { key: string; value: string } | undefined
  >({ key: optionsShowResultFor[0].key, value: optionsShowResultFor[0].value });

  const [lineChartLabel, setLineChartLabel] = useState<string[]>([]);
  const [lineChartDataActual, setLineChartDataActual] = useState<number[]>([]);
  const [lineChartDataPredicted, setLineChartDataPredicted] = useState<number[]>([]);

  const [startTrainingDate, setStartTrainingDate] = useState<string>('2023-11-15');
  const [endTrainingDate, setEndTrainingDate] = useState<string>('2024-04-25');

  const [chartLoading, setChatLoading] = useState(false);

  const handleSelectedCircuitID = async (optionsCircuitID: {
    key: string;
    value: string;
  }) => {
    setSelectedCircuitID(optionsCircuitID);
  };

  const handleTargetAttribute = async (optionsTargetAttribute: {
    key: string;
    value: string;
  }) => {
    setSelectedTargetAttribute(optionsTargetAttribute);
  };

  const handlePredictAhead = async (optionsPredictAhead: {
    key: string;
    value: string;
  }) => {
    setSelectedPredictAhead(optionsPredictAhead);
  };

  const handleShowResultFor = async (optionsShowResultFor: {
    key: string;
    value: string;
  }) => {
    setSelectedShowResultFor(optionsShowResultFor);
  };

  const handleShowPrediction = async () => {
    setChatLoading(true);
    setLineChartDataPredicted([]);

    try {
      const rtt_PredictionApiData = await fetchRttPredictionData(Number(selectedCircuitID?.key), startTrainingDate, endTrainingDate, String(selectedTargetAttribute?.key), Number(selectedPredictAhead?.key), Number(selectedShowResultFor?.key));
      const predictionData = rtt_PredictionApiData["prediction_values"];

      const chartLabels = predictionData.map((item: any) => {
        const dateTimeParts = String(item.date_time).substring(5, 11) + ' ' + String(Math.max(Number(String(item.date_time).substring(17, 19))-2, 0)) + 'H';
        return dateTimeParts;
      });

      const lineChartDataActual = predictionData.map((item: any) => item.actual_rtt);
      const lineChartDataPredicted = predictionData.map((item: any) => item.predicted_rtt);

      setLineChartLabel(chartLabels);
      setLineChartDataActual(lineChartDataActual);
      setLineChartDataPredicted(lineChartDataPredicted);
      
    } catch (error: any) {
      console.error(error.message);
    
    } finally {
      setChatLoading(false);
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

          <div className="line">
            <div className="secondLineDropdown">
              Result For :
              <ScrollableDropdown
                options={optionsShowResultFor}
                onSelect={handleShowResultFor}
              />
            </div>

            <div className="secondLineDropdown">
              Predict Ahead :
              <ScrollableDropdown
                options={optionsPredictAhead}
                onSelect={handlePredictAhead}
              />
            </div>

            <div className="secondLineDropdown">
              Target Variable :
              <ScrollableDropdown
                options={optionsTargetAttribute}
                onSelect={handleTargetAttribute}
              />
            </div>
          </div>

          <button
            onClick={handleShowPrediction}
            className="btn btn-primary weButtonNetworkRTT"
          >
            {chartLoading ? 'Predicting.....' : 'Show Prediction'}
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
