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
  const [disgustValue, setDisgustValue] = useState<number | null>(null);
  const [fearValue, setFearValue] = useState<number | null>(null);
  const [joyValue, setJoyValue] = useState<number | null>(null);
  const [neutralValue, setNeutralValue] = useState<number | null>(null);
  const [sadnessValue, setSadnessValue] = useState<number | null>(null);
  const [surpriseValue, setSurpriseValue] = useState<number | null>(null);

  const [majorSentimentLabel, setMajorSentimentLabel] = useState<string | null>('');
  const [majorSentimentValue, setMajorSentimentValue] = useState<number | null>(null);
  

  const handleTextareaChange = (value: string) => {
    setTextareaValue(value);
  };

  const handleShowCustomerRating = async () => {
    setRatingLoading(true);

    setAngerValue(Number(0))
    setDisgustValue(Number(0))
    setFearValue(Number(0))
    setJoyValue(Number(0))
    setNeutralValue(Number(0))
    setSadnessValue(Number(0))
    setSurpriseValue(Number(0))
    setMajorSentimentLabel(String(''))
    setMajorSentimentValue(Number(0))
    
    try {
      const customerRatingOutputData = await fetchCustomerRatingData(String(textareaValue));
      const customerRatingData = JSON.parse(customerRatingOutputData);

      setAngerValue(Number(customerRatingData["emotion_score"][0]["score"]))
      setDisgustValue(Number(customerRatingData["emotion_score"][1]["score"]))
      setFearValue(Number(customerRatingData["emotion_score"][2]["score"]))
      setJoyValue(Number(customerRatingData["emotion_score"][3]["score"]))
      setNeutralValue(Number(customerRatingData["emotion_score"][4]["score"]))
      setSadnessValue(Number(customerRatingData["emotion_score"][5]["score"]))
      setSurpriseValue(Number(customerRatingData["emotion_score"][6]["score"]))
      setMajorSentimentLabel(String(customerRatingData["sentiment_score"][0]['label']))
      setMajorSentimentValue(Number(customerRatingData["sentiment_score"][0]['score']))
    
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
            disabled={!textareaValue.trim()}
            className="btn btn-primary weButtonCustomerRating"
          >
            {ratingLoading ? 'Calculating.....' : 'Show Rating'}
          </button>
        </div>

        <div className="Output_sentiment" style={{ marginLeft: "40px", marginTop: "60px" }}>

          <p>
            Overall Sentiment: {majorSentimentLabel} <br></br> 
            Sentiment Score: {majorSentimentValue?.toFixed(2)} <br></br> 
          </p>

          <p> 
            --------------------------------------------- <br></br>
            Detailed Emotions  <br></br> 
            Anger: {angerValue?.toFixed(2)} <br></br> 
            Disgust: {disgustValue?.toFixed(2)} <br></br> 
            Fear: {fearValue?.toFixed(2)} <br></br> 
            Joy: {joyValue?.toFixed(2)} <br></br> 
            Neutral: {neutralValue?.toFixed(2)} <br></br> 
            Sadness: {sadnessValue?.toFixed(2)} <br></br> 
            Surprise: {surpriseValue?.toFixed(2)} <br></br> 
          </p>

        </div>

      </div>
    </div>
  );
}

export default CustomerRating;
