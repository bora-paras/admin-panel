import React, { useState } from "react";
import Chart from "react-apexcharts";
import "./LeadDashboard.css";
import { ChevronDown, GripVertical } from "lucide-react";
import Sidebar from "./Sidebar";
const leads = [
  {
    name: "Collins",
    company: "NovaWave LLC",
    location: "New York, USA",
    phone: "+1 875455453",
    status: "Not Contacted",
  },
  {
    name: "Konopelski",
    company: "BlueSky Industries",
    location: "Winchester, KY",
    phone: "+1 989757485",
    status: "Contacted",
  },
  {
    name: "Adams",
    company: "SilverHawk",
    location: "Jamestown, NY",
    phone: "+1 546555455",
    status: "Contacted",
  },
  {
    name: "Schumm",
    company: "SummitPeak",
    location: "Compton, RI",
    phone: "+1 454478787",
    status: "Not Contacted",
  },
];

const dealStages = [
  { name: "Conversation", value: 50 },
  { name: "Follow Up", value: 80 },
  { name: "Inpipeline", value: 120 },
  { name: "Closed", value: 100 },
];

const LeadTable = () => {
  return (
    <div className="ltable">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Recently Created Leads</h2>
          {/* <button className="bg-gray-200 px-3 py-1 rounded-md">Last 30 days</button> */}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border rounded-md">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-2">Lead Name</th>
                <th className="px-4 py-2">Location</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Lead Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2">{lead.name}</td>
                  <td className="px-4 py-2 flex items-center">
                    <div>
                      <p className="font-semibold">{lead.company}</p>
                      <p className="text-sm text-gray-500">{lead.location}</p>
                    </div>
                  </td>
                  <td className="px-4 py-2">{lead.phone}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        lead.status === "Contacted"
                          ? "bg-yellow-500"
                          : "bg-blue-500"
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const WonDealsStage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("Last 3 months");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // 👈 Dropdown state

  const maxValue = Math.max(...dealStages.map((stage) => stage.value));

  return (
    <div className="won">
      <div className="bg-white rounded-lg shadow-sm">
        {/* Header */}
        <div className="p-4 border-b">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="flex items-center text-lg font-semibold text-gray-800">
              <GripVertical className="w-5 h-5 mr-2" />
              Won Deals Stage
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {/* Period Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center bg-gray-200 px-4 py-2 rounded-md text-gray-600 hover:text-gray-800"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)} // 👈 Toggle Dropdown
                >
                  {selectedPeriod}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </button>

                {isDropdownOpen && ( // 👈 Dropdown will open only when true
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg z-10">
                    {["Last 3 months", "Last 6 months", "Last 12 months"].map(
                      (item) => (
                        <button
                          key={item}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => {
                            setSelectedPeriod(item);
                            setIsDropdownOpen(false); // 👈 Close after selection
                          }}
                        >
                          {item}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}

        <div className="p-6">
          <div className="space-y-4">
            {dealStages.map((stage) => (
              <div key={stage.name} className="flex items-center">
                <div className="w-24 text-sm text-gray-600">{stage.name}</div>
                <div className="flex-1">
                  <div className="relative h-8">
                    <div
                      className="absolute h-full bg-green-500 rounded"
                      style={{
                        width: `${(stage.value / maxValue) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="w-16 text-right text-sm text-gray-600">
                  {stage.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const LeadDashboard = () => {
  const chartOptions = {
    chart: { type: "donut" },
    labels: ["Pipelines", "Not Connected", "Closed", "Schedule Service"],
    colors: ["#f1c40f", "#3498db", "#48c2bc", "#338581"],
    legend: { position: "bottom" },
    tooltip: { enabled: true },
  };

  const chartSeries = [7, 9, 12, 14];

  const visitorsChartOptions = {
    chart: { type: "area", height: 230, toolbar: { show: false } },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    colors: ["#e74c3c"],
    xaxis: { categories: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] },
    tooltip: { enabled: true, y: { formatter: (val) => `${val} Visitors` } },
    fill: {
      type: "gradient",
      gradient: { shadeIntensity: 0.3, opacityFrom: 0.6, opacityTo: 0.1 },
    },
  };

  const visitorsChartSeries = [
    { name: "Visitors", data: [200, 400, 500, 700, 900, 1200, 1400] },
  ];

  return (
    <div className="dashboard">
      <div className="stats-container">
        <div className="stat-box">
          <p>Visitors</p>
          <h2>35000</h2>
        </div>
        <div className="stat-box">
          <p>Closed</p>
          <h2>2900</h2>
        </div>
        <div className="stat-box">
          <p>Signups</p>
          <h2>6500</h2>
        </div>
        <div className="stat-box">
          <p>Income</p>
          <h2>72000</h2>
        </div>
      </div>

      <div className="card-header">
        <h2>Overview</h2>
      </div>

      <div className="overview">
        <div className="overview-box">
          <h3>Visitors</h3>
          <Chart
            options={visitorsChartOptions}
            series={visitorsChartSeries}
            type="area"
            height={230}
          />
          <span className="highlight">10% higher than last month</span>
        </div>

        <div className="overview-box">
          <h3> Monthly Average</h3>
          <div className="stat-box1">
            <p>Visitors</p>
            <h2>35k</h2>
          </div>
          <div className="stat-box2">
            <p>Income</p>
            <h2>72k</h2>
          </div>
          <span className="highlight">12% higher than last month</span>
        </div>
      </div>

      <div className="parent-container">
        {" "}
        {/* Parent Div */}
        <div className="sales-chart">
          {" "}
          {/* Child Div 1 */}
          <h3 className="chart-title">Closed</h3>
          <Chart
            options={visitorsChartOptions}
            series={visitorsChartSeries}
            type="area"
            height={230}
          />
          <div className="highlight">
            <span className="badge">12% higher than last month</span>
          </div>
        </div>
        <div className="tasks">
          {" "}
          {/* Child Div 2 */}
          <h3>Tasks</h3>
          <div className="task-chart">
            <Chart
              options={chartOptions}
              series={chartSeries}
              type="donut"
              width="400"
            />
          </div>
        </div>
      </div>
      <WonDealsStage />
      <div className="activity-status">
        <h3>Activity</h3>
        <div className="activity-item">
          <p>IV Drip</p> <span className="badge danger">High</span>
        </div>
        <div className="activity-item">
          <p>Teeth Bleeching</p> <span className="badge primary">High</span>
        </div>
        <div className="activity-item">
          <p>Hifu</p> <span className="badge primary">High</span>
        </div>
        <div className="activity-item">
          <p>Botox Dubai</p> <span className="badge danger">High</span>
        </div>
        <div className="activity-item">
          <p>Removal</p> <span className="badge danger">High</span>
        </div>
        <div className="activity-item">
          <p>Laser Tatto</p> <span className="badge primary">High</span>
        </div>
      </div>

      <LeadTable />
      {/* <ProjectsByStage /> */}
    </div>
  );
};

/*const ProjectsByStage = () => {
  const chartOptions = {
    chart: { type: "donut" },
    labels: ["Inpipeline", "Follow Up", "Schedule Service", "Conversation"],
    colors: ["#008ffb", "#00e396", "#feb019", "#ff4560"],
    legend: { position: "bottom" },
  };

  const chartSeries = [35.5, 8.4, 25, 31.1];

  return (
    <div className="projects-by-stage">
      <h2>Projects By Stage</h2>
      <div className="time-filters">
        <button>Last 30 Days</button>
        <button>Last 15 Days</button>
      </div>
      <Chart options={chartOptions} series={chartSeries} type="donut" width="650" />
    </div>
  );
};*/

export default LeadDashboard;
