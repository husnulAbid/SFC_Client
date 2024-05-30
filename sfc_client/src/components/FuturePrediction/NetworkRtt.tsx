import { useState } from "react";

import React from "react";
import Sidebar from "../SideBar";
import ScrollableDropdown from "../Common/ScrollableDropdown";

import "../../assets/css/NetworkRtt.css";


const fastapi_project_url = 'http://127.0.0.1:5100';

const fetchRttPredictionData = async (
  circuit_id: number
) => {
  const apiUrl = `${fastapi_project_url}/prediction/network_rtt_prediction?circuit_id=${circuit_id}&next_hours=6&target_att=maxrtt_avg&hour_ahead=24`;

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

  const handleSelectedCircuitID = async (optionsCircuitID: {
    key: string;
    value: string;
  }) => {
    setSelectedCircuitID(optionsCircuitID);
  };

  const handleShowPrediction = async () => {
    try {
      const rtt_PredictionApiData = await fetchRttPredictionData(Number(selectedCircuitID?.key));
      const predictionData = rtt_PredictionApiData["prediction_values"];
      
    } catch (error: any) {
      console.error(error.message);
    }
  };

  return (
    <div>
      <Sidebar />

      <div className="mainBody">
        <h5>Network RTT</h5>

        <div className="inputNetworkRtt">
          <div className="selectCircuitIdDropdown">
            Circuit ID :
            <ScrollableDropdown
              options={optionsCircuitID}
              onSelect={handleSelectedCircuitID}
            />
          </div>

          <button
            onClick={handleShowPrediction}
            className="btn btn-primary weButton "
          >
            Show Prediction{" "}
          </button>
        </div>

      </div>
    </div>
  );
}

export default NetworkRTT;
