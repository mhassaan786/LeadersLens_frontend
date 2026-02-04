
// import "bootstrap-icons/font/bootstrap-icons.css";
import { FaArrowLeft } from "react-icons/fa";
import "../CombinedCSS/users/overviewSec.css"
import { Chart, ArcElement, Tooltip, Legend, DoughnutController } from "chart.js";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { restApi } from "../ext_components/fetch";
import { toast } from "react-toastify";
import { ERRORS } from "../ext_components/env";
// import {fetchValidResponse} from "../validate-response.js";

export default function Overview({ userData }) {

  const nav = useNavigate();
  // states
  
  // data
  const [indFeedback, setIndFeed] = useState(0)
  const [avgScore, setAvg] = useState(0)
  const [actLeaders, setLeaders] = useState(0)
  const [statesData, setStates] = useState({
    peers: 0,
    leaders: 0,
    managers: 0,
    subOr: 0
  });

  // chart register
  Chart.register(ArcElement, Tooltip, Legend, DoughnutController);

  const chartRef = useRef(null)
  const chartInstance = useRef(null)

  useEffect(() => {
    if (chartRef.current || true) {
      // Cleanup existing chart if any
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      // Create new chart
      chartInstance.current = new Chart(chartRef.current, {
        type: "doughnut",
        data: {
          labels: ["Peers", "Leaders", "Managers", "Subordinates"],
          datasets: [
            {
              data: [statesData.peers, statesData.leaders, statesData.managers, statesData.subOr],
              borderColor: "#1C4B5E",
              tension: 0.4,
              backgroundColor: [
                'red',
                'blue',
                'yellow',
                'green'
              ],
              pointRadius: 4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
        },
      });
    }
  }, [statesData]);

  // Fetching the chart information for the server
  useEffect(() => {
    (async () => {

      const response = await restApi('/auth/users/get/overview', {}, toast, nav);
      if (!response) return;

      if (response.msg !== 'ok') {
        toast.error(ERRORS.CNT_DEV);
        return;
      }

      // ===ResponseType===
      // response.indivisualFeedbacks: number
      // response.avgScore: number
      // response.leaders: number
      // response.managers: number
      // response.subordinates: number
      // response.peers: number
      // ===ResponseType===
      
      /* const response = await fetchValidResponse('/auth/backend/apis/user/overview', {
        isJsonResponse: true
      });
      if(!response)
        return;
      // Checking if user is logged in or not if not then sending him to the login page
      if(!response.login){
        nav('/login', {replace:true});
        return;
      }

      // Putting data at the frontend
      setStates({
        leaders: response.activeLeaders,
        managers: response.activeManagers,
        subOr: response.activeSubordinates,
        peers: response.activePeers
      });
      setIndFeed(response.indivisualFeedbacks);
      setAvg(response.avgScore);
      setLeaders(response.activeLeaders);
      */
     
      // Dummy data
      setStates({
        leaders: response.leaders,
        managers: response.managers,
        subOr: response.subordinates,
        peers: response.peers
      });
      setIndFeed(response.indivisualFeedbacks);
      setAvg(response.avgScore);
      setLeaders(response.leaders);
      // setIndFeed(13);
      // setAvg(4.5);
      // setLeaders(2);
    })();
  }, []);

  // Dummy data
  // const userData = {
  //   name: "Muhammad Hassaan"
  // }

  return (
    <>
      {/* <Header userData={userData} setUserData={setUserData} /> */}
      <div>
        {/* <h1>Welcome {userData.name}!</h1> */}
        <h1>Overview on {userData.name}!</h1>
        <div className="ovBody">
          {/* stastics */}
          <div id="tray">
            <h3>Statistics based on your profile</h3>
            <div className="cardov">
              <h4>Individual Feedbacks</h4>
              <p>{indFeedback} completed</p>
            </div>
            <div className="cardov">
              <h4>Average Score</h4>
              <p>{avgScore}/5</p>
            </div>
            <div className="cardov">
              <h4>Active Leaders</h4>
              <p>{actLeaders}</p>
            </div>
          </div>
          {/* graph */}
          {/* <div>
            <canvas ref={chartRef} id="graphSt">
            </canvas>
          </div> */}
          {
            (indFeedback > 0) ? (
              <div>
                <canvas ref={chartRef} id="graphSt">
                </canvas>
              </div>
            ) : (
              <div>
                <p id="showAnaylze">There is no enough data to analyse.</p>
              </div>
            )
          }
        </div>

        <button className="nav_btn" onClick={() => nav(-1)}> <FaArrowLeft /> Back </button>
      </div>
    </>
  )
}