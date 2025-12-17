import React from "react";
import "./SocialMedia.css";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Gender Data
const data = [
  { name: "Male", value: 3500, color: "#338581" },
  { name: "Female", value: 2365, color: "#c69d5f" },
  { name: "Neutral", value: 1286, color: "#52d6d0" },
];

// Age Group Data
const data0 = [
  { ageGroup: "10-20 yrs", count: 2000 },
  { ageGroup: "20-30 yrs", count: 3000 },
  { ageGroup: "30-40 yrs", count: 16000 },
  { ageGroup: "40-55 yrs", count: 14000 },
  { ageGroup: "55+ yrs", count: 2000 },
];

// Audience Growth Data
const data1 = [
  { date: "01/01", organic: 1000, paid: 1200 },
  { date: "02/01", organic: 2500, paid: 3000 },
  { date: "03/01", organic: 5000, paid: 6200 },
  { date: "04/01", organic: 4000, paid: 5600 },
  { date: "05/01", organic: 3000, paid: 3500 },
  { date: "06/01", organic: 3500, paid: 4000 },
  { date: "07/01", organic: 3700, paid: 4100 },
  { date: "08/01", organic: 3800, paid: 4200 },
  { date: "09/01", organic: 3400, paid: 3900 },
  { date: "10/01", organic: 3200, paid: 3600 },
  { date: "11/01", organic: 5000, paid: 6800 },
];

// Top Locations Data
const data2 = [
  { country: "United States of America", value: 13000 }, // Updated to match GeoJSON
  { country: "Japan", value: 9000 },
  { country: "Australia", value: 8000 },
  { country: "Brazil", value: 7500 },
  { country: "France", value: 7200 },
  { country: "Germany", value: 6000 },
  { country: "India", value: 12000 },
];

// Function to determine country color based on value
const getColor = (value) => {
  if (value >= 10000) return "#c69d5f";
  if (value >= 8000) return "#3bc0b9";
  if (value >= 7000) return "#338581";
  return "#E0E0E0";
};

// Create a map of country colors
const countryColors = data2.reduce((acc, { country, value }) => {
  acc[country] = getColor(value);
  return acc;
}, {});

const GoogleAnalytics = () => {
  return (
    <div className="social-media-container">
      <div className="social-header">
        <h2>GoogleAnalytics Overview</h2>
      </div>
      <div className="stats-container2">
        <div className="stat-box2">
          <p>Total followers</p>
          <h2>450+</h2>
        </div>
        <div className="stat-box2">
          <p>Total Posts</p>
          <h2>1000+</h2>
        </div>
        <div className="stat-box2">
          <p>Total Likes</p>
          <h2>65000+</h2>
        </div>
        <div className="stat-box2">
          <p>Total Shares</p>
          <h2>7200+</h2>
        </div>
      </div>

      {/* Gender Chart */}
      <div className="ch">
        <div className="chart-container">
        <div className="h">
          <h2>GENDER</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="ch0">
          <h2 className="chart-title">ORGANIC VS. PAID LIKES</h2>
          <div className="graph-container">
            <div className="axis">
              <div className="axis-labels">
                <span>0</span>
                <span>200</span>
                <span>400</span>
                <span>600</span>
                <span>800</span>
              </div>
              <div className="grid-lines">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>
            </div>
            <div className="bars">
              <div className="bar paid" style={{ width: "70%" }}>
                <span>PAID</span>
              </div>
              <div className="bar organic" style={{ width: "50%" }}>
                <span>ORGANIC</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Age Group Chart */}
      <div className="chart-container0">
      
        <h2>AGE</h2>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart layout="vertical" data={data0} margin={{ top: 10, right: 30, left: 50, bottom: 10 }}>
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis dataKey="ageGroup" type="category" tick={{ fontSize: 14 }} />
            <Tooltip />
            <Bar dataKey="count" fill="#338581" barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Audience Growth Chart */}
      <div className="chart-container00">
        <h2>AUDIENCE GROWTH</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data1}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="organic" stroke="#c69d5f" strokeWidth={2} />
            <Line type="monotone" dataKey="paid" stroke="#338581" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Locations Map */}
      <div className="map-container">
        <h2>TOP LOCATIONS</h2>
        <div className="map-wrapper">
          <ComposableMap projection="geoMercator" projectionConfig={{ scale: 150 }}>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const country = geo.properties.name; // Use `name` instead of `NAME`
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={countryColors[country] || "#E0E0E0"}
                      stroke="#000"
                      strokeWidth={0.3}
                      style={{
                        default: { outline: "none" },
                        hover: { fill: "#c69d5f", outline: "none" },
                        pressed: { fill: "#338581", outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ComposableMap>
          <div className="legend">
            <h4>Users</h4>
            <div className="legend-item">
              <span className="box dark"></span> 10,000+
            </div>
            <div className="legend-item">
              <span className="box medium"></span> 8,000+
            </div>
            <div className="legend-item">
              <span className="box light"></span> 7,000+
            </div>
          </div>
        </div>
      </div>
      <h2 className="-title">Leads Details</h2>
      <div className="leads-container">
      
      <table   className="leads-table">

        <thead>
          <tr>
          
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Location</th>
            <th>Status</th>
            <th>Created at</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            
            <td>Rahul Sharma</td>
            <td>rahul@example.com</td>
            <td>+91 9876543210</td>
            <td>Delhi</td>
            
            <td>Active</td>
            <td>2025-03-05</td>
          </tr>
          <tr>
          
            <td>Pooja Verma</td>
            <td>pooja@example.com</td>
            <td>+91 9865321470</td>
            <td>Mumbai</td>
            
            <td>Pending</td>
            <td>2025-03-04</td>
          </tr>
          <tr>
          
            <td>Amit Singh</td>
            <td>amit@example.com</td>
            <td>+91 9988776655</td>
            <td>Bangalore</td>
            
            <td>Active</td>
            <td>2025-03-03</td>
          </tr>
        </tbody>
        <tbody>
          <tr>
            
            <td>Rahul Sharma</td>
            <td>rahul@example.com</td>
            <td>+91 9876543210</td>
            <td>Delhi</td>
            
            <td>Active</td>
            <td>2025-03-05</td>
          </tr>
          <tr>
            
            <td>Pooja Verma</td>
            <td>pooja@example.com</td>
            <td>+91 9865321470</td>
            <td>Mumbai</td>
          
            <td>Pending</td>
            <td>2025-03-04</td>
          </tr>
          <tr>
            
            <td>Amit Singh</td>
            <td>amit@example.com</td>
            <td>+91 9988776655</td>
            <td>Bangalore</td>
            
            <td>Active</td>
            <td>2025-03-03</td>
          </tr>
        </tbody>
        <tbody>
          <tr>
          
            <td>Rahul Sharma</td>
            <td>rahul@example.com</td>
            <td>+91 9876543210</td>
            <td>Delhi</td>
            
            <td>Active</td>
            <td>2025-03-05</td>
          </tr>
          <tr>
          
            <td>Pooja Verma</td>
            <td>pooja@example.com</td>
            <td>+91 9865321470</td>
            <td>Mumbai</td>
            
            <td>Pending</td>
            <td>2025-03-04</td>
          </tr>
          <tr>
            
            <td>Amit Singh</td>
            <td>amit@example.com</td>
            <td>+91 9988776655</td>
            <td>Bangalore</td>
            
            <td>Active</td>
            <td>2025-03-03</td>
          </tr>
        </tbody>
        <tbody>
          <tr>
            
            <td>Rahul Sharma</td>
            <td>rahul@example.com</td>
            <td>+91 9876543210</td>
            <td>Delhi</td>
            
            <td>Active</td>
            <td>2025-03-05</td>
          </tr>
          <tr>
            
            <td>Pooja Verma</td>
            <td>pooja@example.com</td>
            <td>+91 9865321470</td>
            <td>Mumbai</td>
            
            <td>Pending</td>
            <td>2025-03-04</td>
          </tr>
          <tr>
            
            <td>Amit Singh</td>
            <td>amit@example.com</td>
            <td>+91 9988776655</td>
            <td>Bangalore</td>
            
            <td>Active</td>
            <td>2025-03-03</td>
          </tr>
        </tbody>
      </table>
    </div>
    </div>
     );
    };

  

export default GoogleAnalytics;