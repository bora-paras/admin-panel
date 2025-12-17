import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import "./DealDashboard.css";

const DealDashboard = () => {
  const [selectedPipeline, setSelectedPipeline] = useState("Sales Pipeline");
  const [selectedPeriod, setSelectedPeriod] = useState("Last 30 Days");
  const [pipeline, setPipeline] = useState("Sales Pipeline"); 
  const [duration, setDuration] = useState("Last 3 months"); 
  

  const deals = [
    {
      name: "Collins",
      stage: "Conversation",
      value: "$04,51,000",
      status: "Lost",
    },
    {
      name: "Konopelski",
      stage: "Pipeline",
      value: "$14,51,000",
      status: "Won",
    },
    {
      name: "Adams",
      stage: "Won",
      value: "$12,51,000",
      status: "Won",
    },
    {
      name: "Schumm",
      stage: "Lost",
      value: "$51,000",
    
      status: "Lost",
    },
    {
      name: "Wisozk",
      stage: "Follow Up",
      value: "$67,000",
      status: "Won",
    },
  ];
  // Chart Data for Deals By Stage
  const [dealsChartData, setDealsChartData] = useState({
    series: [{ name: "Sales", data: [400, 130, 248, 470, 470, 180] }],
    options: {
      chart: { type: "bar", height: 350 },
      colors: ["#338581"],
      plotOptions: {
        bar: { horizontal: false, columnWidth: "50%", endingShape: "rounded" },
      },
      dataLabels: { enabled: true },
      stroke: { show: true, width: 2, colors: ["transparent"] },
      xaxis: { categories: ["InPipeline", "Follow Up", "Schedule", "Conversation", "Won", "Lost"] },
      yaxis: { title: { text: "Sales Value" } },
      fill: { opacity: 1 },
      tooltip: { y: { formatter: (val) => `${val}` } },
    },
  });
  
  const [leadsChartData, setLeadsChartData] = useState({
    series: [{ name: "Leads", data: [450, 200, 380] }],
    options: {
      chart: { type: "bar", height: 350 },
      plotOptions: { bar: { horizontal: true, columnWidth: "50%", endingShape: "rounded" } },
      colors: ["#c69d5f"],
      dataLabels: { enabled: false },
      xaxis: { categories: ["- Conversation", "Follow Up", "InPipeline"] },
    },
  });

  // State for Chart Data
  const [chartSeries, setChartSeries] = useState([{ name: "Deals", data: [10, 20, 30, 15, 25, 40, 30, 20, 30, 15, 25, 60] }]);




  useEffect(() => {
    let newData;
    if (selectedPipeline === "Marketing Pipeline") {
      newData =
        selectedPeriod === "Last 30 Days"
          ? [300, 100, 200, 400, 350, 150]
          : selectedPeriod === "Last 15 Days"
          ? [250, 80, 180, 350, 300, 120]
          : [200, 60, 150, 300, 250, 100];
    } else {
      newData =
        selectedPeriod === "Last 30 Days"
          ? [400, 130, 248, 470, 470, 180]
          : selectedPeriod === "Last 15 Days"
          ? [350, 110, 220, 420, 420, 160]
          : [300, 90, 190, 370, 370, 140];
    }

    setDealsChartData((prevState) => ({
      ...prevState,
      series: [{ name: "Sales", data: newData }],
    }));
  }, [selectedPipeline, selectedPeriod,]);

  useEffect(() => {
    let newLeadData;
    if (selectedPipeline === "Marketing Pipeline") {
      newLeadData =
        selectedPeriod === "Last 30 Days"
          ? [500, 250, 400]
          : selectedPeriod === "Last 15 Days"
          ? [450, 200, 350]
          : selectedPeriod === "Last 7 Days"
          ? [400, 180, 300]
          : [350, 150, 280];
    } else {
      newLeadData =
        selectedPeriod === "Last 30 Days"
          ? [450, 200, 380]
          : selectedPeriod === "Last 15 Days"
          ? [400, 180, 320]
          : selectedPeriod === "Last 7 Days"
          ? [350, 150, 280]
          : [300, 120, 240];
    }

    setLeadsChartData((prevState) => ({
      ...prevState,
      series: [{ name: "Leads", data: newLeadData }],
    }));
  }, [selectedPipeline, selectedPeriod]);

  // Update chart when pipeline or duration changes
  useEffect(() => {
    let newData;
    if (pipeline === "Marketing Pipeline") {
      newData = duration === "Last 3 months" ? 
        [20, 30, 25, 40, 35, 50, 45, 30, 20, 15, 25, 35] :
        duration === "Last 6 months" ? 
        [25, 40, 35, 50, 45, 60, 55, 40, 30, 20, 35, 45] :
        [30, 50, 45, 60, 55, 70, 65, 50, 40, 35, 45, 55];
    } else {
      newData = duration === "Last 3 months" ? 
        [10, 20, 15, 25, 20, 30, 25, 20, 15, 10, 20, 30] :
        duration === "Last 6 months" ? 
        [15, 25, 20, 35, 30, 40, 35, 30, 25, 20, 30, 40] :
        [20, 30, 25, 40, 35, 50, 45, 40, 35, 30, 40, 50];
    }
    setChartSeries([{ name: "Deals", data: newData }]);
  }, [pipeline, duration]);

  const chartOptions = {
    chart: { type: "area", toolbar: { show: false } },
    xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },
    stroke: { curve: "smooth", width: 3, colors: ["#c69d5f"] },
    fill: { type: "gradient", gradient: { shadeIntensity: 0.3, opacityFrom: 0.5, opacityTo: 0.1, stops: [0, 90, 100] } },
    markers: { size: 5, colors: ["#338581"], strokeColors: "#fff", strokeWidth: 2 },
    dataLabels: { enabled: false },
  };

  return (
    <div className="deal-dashboard">
      <div className="dashboard-container">
        <h3 className="dashboard-title">Deals Dashboard</h3>
      </div>
      <div className="stats-container1">
        <div className="stat-box1"><p>Visitors</p><h2>35000</h2></div>
        <div className="stat-box1"><p>Closed</p><h2>2900</h2></div>
        <div className="stat-box1"><p>Signups</p><h2>6500</h2></div>
        <div className="stat-box1"><p>Income</p><h2>72000</h2></div>
      </div>

      {/* Deals Table */}
      <div className="deals-table">
        <h4>Recently Created Deals</h4>
        <table>
          <thead>
            <tr>
              <th>Deal Name</th>
              <th>Stage</th>
              <th>Deal Value</th>
              <th></th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal, index) => (
              <tr key={index}>
                <td>{deal.name}</td>
                <td>{deal.stage}</td>
                <td>{deal.value}</td>
                <td>{deal.probability}</td>
                <td
                  className={
                    deal.status === "Won" ? "status-won" : "status-lost"
                  }
                >
                  {deal.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Deals By Stage */}

      <div className="de">
        <div className="deals-by-stage">
          <h4>Deals By Stage</h4>
          <div className="filters">
            {/* Pipeline Dropdown */}
            <div className="dropdown">
              <button className="dropdown-btn">{selectedPipeline} ▼</button>
              <div className="dropdown-content">
                {[
                  "Marketing Pipeline",
                  "Closed Pipeline",
                  "Email",
                  "Chats",
                
                ].map((pipeline) => (
                  <div
                    key={pipeline}
                    onClick={() => setSelectedPipeline(pipeline)}
                  >
                    {pipeline}
                  </div>
                ))}
              </div>
            </div>

            {/* Period Dropdown */}
            <div className="dropdown">
              <button className="dropdown-btn">{selectedPeriod} ▼</button>
              <div className="dropdown-content">
                {["Last 30 Days", "Last 15 Days", "Last 7 Days"].map(
                  (period) => (
                    <div key={period} onClick={() => setSelectedPeriod(period)}>
                      {period}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Leads By Stage Section */}
        <div className="leads-container">
          <h4 className="leads-title">Leads By Stage</h4>

          <div className="dropdowns">
            {/* Pipeline Dropdown */}
            <div className="dropdown">
              <button className="dropdown-btn">{selectedPipeline} ▼</button>
              <div className="dropdown-content">
                {[
                  "Marketing Pipeline",
                  "Closed Pipeline",
                  "Email",
                  "Chats",
                  
                ].map((pipeline) => (
                  <div
                    key={pipeline}
                    onClick={() => setSelectedPipeline(pipeline)}
                  >
                    {pipeline}
                  </div>
                ))}
              </div>
            </div>

            {/* Period Dropdown */}
            <div className="dropdown">
              <button className="dropdown-btn">{selectedPeriod} ▼</button>
              <div className="dropdown-content">
                {[
                  "Last 30 Days",
                  "Last 15 Days",
                  "Last 7 Days",
                  
                ].map((period) => (
                  <div key={period} onClick={() => setSelectedPeriod(period)}>
                    {period}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart Component for Deals By Stage */}
      <div className="chart">
      <div className="chart-container">
        <Chart
          options={dealsChartData.options}
          series={dealsChartData.series}
          type="bar"
          height={350}
        />
      </div>

      {/* Bar Chart Component for Leads By Stage */}
      
      <div className="chart-container1">
        <Chart
          options={leadsChartData.options}
          series={leadsChartData.series}
          type="bar"
          height={350}
        />
      </div>
    </div>
    <div className="deals-container">
      <h4 className="deals-title">
        <span className="icon"></span> Deals by Year
      </h4>
      <div className="filters">
        <div className="dropdown">
          <button className="dropdown-btn">{pipeline} ▼</button>
          <div className="dropdown-menu">
            <div onClick={() => setPipeline("Marketing Pipeline")}>Marketing Pipeline</div>
            <div onClick={() => setPipeline("Sales Pipeline")}>Closed Pipeline</div>
          </div>
        </div>
        <div className="dropdown">
          <button className="dropdown-btn">{duration} ▼</button>
          <div className="dropdown-menu">
            <div onClick={() => setDuration("Last 3 months")}>Last 3 months</div>
            <div onClick={() => setDuration("Last 6 months")}>Last 6 months</div>
            <div onClick={() => setDuration("Last 12 months")}>Last 12 months</div>
          </div>
        </div>
      </div>
    </div>
    <div className="chart-container3">
      <Chart options={chartOptions} series={chartSeries} type="area" height={300} />
    </div>
    </div>
    
  );
};

export default DealDashboard;
