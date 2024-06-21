import { FLASK_API_URL } from '../../constants';

import axios from 'axios';
import Sidebar from "../SideBar";
import { useState } from 'react';
import ModernTextArea from "../Common/ModerTextArea";
import '../../assets/css/CustomerFeedback.css'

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

  const [angerValue, setAngerValue] = useState<number>(0);
  const [disgustValue, setDisgustValue] = useState<number>(0);
  const [fearValue, setFearValue] = useState<number>(0);
  const [joyValue, setJoyValue] = useState<number>(0);
  const [neutralValue, setNeutralValue] = useState<number>(0);
  const [sadnessValue, setSadnessValue] = useState<number>(0);
  const [surpriseValue, setSurpriseValue] = useState<number>(0);

  const [majorSentimentLabel, setMajorSentimentLabel] = useState<string>('');
  const [majorSentimentValue, setMajorSentimentValue] = useState<number>(0);
  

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
        <h5>Emotions Extraction From Feedback</h5>

        <div className="Input_text">
          <ModernTextArea
            placeholder="Sorry the Emotion Extraction API is currently down. Please visit Git repo to check API code"
            onChange={handleTextareaChange}
          />

          <button
            onClick={handleShowCustomerRating}
            disabled={true}
            className="btn btn-primary weButtonCustomerRating"
          >
            {ratingLoading ? 'Analyzing.....' : 'Extract Emotions'}
          </button>
        </div>

        <p style={{marginTop: "30px" }}>
          Git Repo: &nbsp;:&nbsp;
          <a href="https://github.com/husnulAbid/SFC_Model/">SFC Model</a>
        </p>

        <div className="Output_sentiment" style={{ marginLeft: "40px", marginTop: "50px" }}>

          <div className="emotion_show_style">
            <span>Anger (😤) : {(angerValue*100)?.toFixed(2)}%</span>
            <input type="range" min="0" max="100" value={angerValue*100} style={{ width: '100%' }}/> 
          </div>

          <div className="emotion_show_style">
            <span>Disgust (😩) : {(disgustValue*100)?.toFixed(2)}%</span>
            <input type="range" min="0" max="100" value={disgustValue*100} style={{ width: '100%' }}/> 
          </div>

          <div className="emotion_show_style">
            <span>Fear (😨) : {(fearValue*100)?.toFixed(2)}%</span>
            <input type="range" min="0" max="100" value={fearValue*100} style={{ width: '100%' }}/> 
          </div>

          <div className="emotion_show_style">
            <span>Joy (😃) : {(joyValue*100)?.toFixed(2)}%</span>
            <input type="range" min="0" max="100" value={joyValue*100} style={{ width: '100%' }}/> 
          </div>

          <div className="emotion_show_style">
            <span>Neutral (😐) : {(neutralValue*100)?.toFixed(2)}%</span>
            <input type="range" min="0" max="100" value={neutralValue*100} style={{ width: '100%' }}/> 
          </div>

          <div className="emotion_show_style">
            <span>Sadness (😔) : {(sadnessValue*100)?.toFixed(2)}%</span>
            <input type="range" min="0" max="100" value={sadnessValue*100} style={{ width: '100%' }}/> 
          </div>

          <div className="emotion_show_style">
            <span>Surprise (😲) : {(surpriseValue*100)?.toFixed(2)}%</span>
            <input type="range" min="0" max="100" value={surpriseValue*100} style={{ width: '100%' }}/> 
          </div>

          <p>
            <br></br> <br></br> 
            --------------------------------------------------------------------<br></br> 
            Overall Sentiment: {(majorSentimentValue*100)?.toFixed(0)}% {majorSentimentLabel} feelings <br></br>
            --------------------------------------------------------------------<br></br> 
          </p>

        </div>

      </div>
    </div>
  );
}

export default CustomerRating;
