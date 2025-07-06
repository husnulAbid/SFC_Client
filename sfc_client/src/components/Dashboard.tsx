import "../assets/css/MainBody.css";

import Sidebar from "./SideBar";
import Card from "react-bootstrap/Card";
import "../assets/css/Dashboard.css";

import meat_consumption_pie_img_1 from "../assets/photo/meat_consumption_1.png";
import war_effect_img_1 from "../assets/photo/war_effect_1.png";
import tweet_trend_img_1 from "../assets/photo/tweet_trend_1.jpg";
import emotion_extraction_img_1 from "../assets/photo/emotion_extraction_1.png";
import weather_img_1 from "../assets/photo/weather_1.jpg";
import rtt_prediction_2 from "../assets/photo/rtt_prediction_2.jpg"


function Dashboard() {
  return (
    <div>
      <Sidebar />

      <div className="mainBody">
        <h4>Dashboard</h4>

        <div className="futurePredictCards">
          <h5 className="section-title">Machine Learning Models</h5>
          
          
          <Card
            border="info"
            className="dashboard-card"
          >
            <Card.Img
              variant="top"
              src={rtt_prediction_2}
              alt="Card Image"
            />

            <Card.Body>
              <Card.Text className="card-text">Network RTT</Card.Text>
              <Card.Link
                href="/future_prediction/network_rtt"
                className="card-link"
              >
                View Page
              </Card.Link>
            </Card.Body>
          </Card>

          <Card
            border="info"
            className="dashboard-card"
          >
            <Card.Img
              variant="top"
              src={emotion_extraction_img_1}
              alt="Card Image"
            />

            <Card.Body>
              <Card.Text className="card-text">Emotions Extraction</Card.Text>
              <Card.Link
                href="/future_prediction/customer_rating"
                className="card-link"
              >
                View Page
              </Card.Link>
            </Card.Body>
          </Card>

          <Card
            border="info"
            className="dashboard-card"
          >
            <Card.Img
              variant="top"
              src={weather_img_1}
              alt="Card Image"
            />

            <Card.Body>
              <Card.Text className="card-text">Weather Forecast</Card.Text>
              <Card.Link
                href="/future_prediction/weather_forecast"
                className="card-link"
              >
                View Page
              </Card.Link>
            </Card.Body>
          </Card>
        </div>
        
        <div className="dataAnalysisCards">
          <h5 className="section-title">Data Analysis</h5>

          <Card
            border="info"
            className="dashboard-card"
          >
            <Card.Img
              variant="top"
              src={meat_consumption_pie_img_1}
              alt="Card Image"
            />

            <Card.Body>
              <Card.Text className="card-text">Meat Consumption</Card.Text>
              <Card.Link
                href="/data_analysis/meat_consumption"
                className="card-link"
              >
                View Page
              </Card.Link>
            </Card.Body>
          </Card>

          <Card
            border="info"
            className="dashboard-card"
          >
            <Card.Img
              variant="top"
              src={war_effect_img_1}
              alt="Card Image"
            />

            <Card.Body>
              <Card.Text className="card-text">War Effect</Card.Text>
              <Card.Link
                href="/data_analysis/war_effect"
                className="card-link"
              >
                View Page
              </Card.Link>
            </Card.Body>
          </Card>

          <Card
            border="info"
            className="dashboard-card"
          >
            <Card.Img
              variant="top"
              src={tweet_trend_img_1}
              alt="Card Image"
            />

            <Card.Body>
              <Card.Text className="card-text">Tweet Topics</Card.Text>
              <Card.Link
                href="/data_analysis/tweet_trend"
                className="card-link"
              >
                View Page
              </Card.Link>
            </Card.Body>
          </Card>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
