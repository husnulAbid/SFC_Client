import { FLASK_API_URL } from '../../constants';

import axios from 'axios';
import Sidebar from "../SideBar";
import React, { useState } from 'react';
import ModernTextArea from "../Common/ModerTextArea";


const flask_api_project_url = FLASK_API_URL;


const fetchCustomerRatingData = async (feedback: string) => {
  try {
    const response = await axios.post(`${flask_api_project_url}/prediction/customer_rating_prediction`, {
      feedback: feedback
    });

    return JSON.stringify(response.data);
  } catch (error: any) {
    throw new Error(`Error fetching data from the API: ${error.message}`);
  }
};


function CustomerRating() {

  const [textareaValue, setTextareaValue] = useState('');
  const [ratingLoading, setRatingLoading] = useState(false);

  const [angerValue, setAngerValue] = useState<number | null>(null);
  const [fearValue, setFearValue] = useState<number | null>(null);

  const handleTextareaChange = (value: string) => {
    setTextareaValue(value);
  };

  const handleShowCustomerRating = async () => {
    setRatingLoading(true);
    
    try {
      const customerRatingOutputData = await fetchCustomerRatingData(String(textareaValue));
      console.log(customerRatingOutputData)
    
    } catch (error: any) {
      console.error(error.message);
    
    } finally{
      setRatingLoading(false);
    }
  };

  return (
    <div>
      <Sidebar />

      <div className="mainBody">
        <h5>Customer Rating</h5>

        <div className="Input_text">
          <ModernTextArea
            placeholder="Type Your Feedback...."
            onChange={handleTextareaChange}
          />

          <button
            onClick={handleShowCustomerRating}
            className="btn btn-primary weButtonCustomerRating"
          >
            {ratingLoading ? 'Calculating.....' : 'Show Rating'}
          </button>
        </div>

      </div>
    </div>
  );
}

export default CustomerRating;
