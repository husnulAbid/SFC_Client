import { useState } from "react";

import React from "react";
import Sidebar from "../SideBar";
import ScrollableDropdown from "../Common/ScrollableDropdown";

import "../../assets/css/NetworkRtt.css";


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
      console.log('button clicked at rtt');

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
