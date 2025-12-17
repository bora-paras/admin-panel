import React, { useEffect } from "react";
import Sidebar from "./Sidebar";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import "./Dashboard.css";

const Dashboard = ({ isDarkMode }) => {
  useEffect(() => {
    document.title = "Admin Dashboard";
  }, []);

  const pieData = [
    { name: "Leads", value: 7 },
    { name: "Projects", value: 300 },
    { name: "Tasks", value: 300 },
    { name: "Users", value: 200 },
  ];

  const barData = [
    { name: "Jan", Messages: 120 },
    { name: "Feb", Messages: 150 },
    { name: "Mar", Messages: 170 },
    { name: "Apr", Messages: 200 },
    { name: "May", Messages: 250 },
    { name: "Jun", Messages: 300 },
  ];

  const leadDetails = [
    {
      name: "John Doe",
      phone: "+1 123 456 7890",
      email: "john.doe@example.com",
      platform: "Website",
      status: "Active",
    },
    {
      name: "Jane Smith",
      phone: "+1 987 654 3210",
      email: "jane.smith@example.com",
      platform: "Mobile App",
      status: "Pending",
    },
    {
      name: "Mike Johnson",
      phone: "+1 456 789 1234",
      email: "mike.johnson@example.com",
      platform: "Website",
      status: "Completed",
    },
    {
      name: "Emily Davis",
      phone: "+1 321 654 9870",
      email: "emily.davis@example.com",
      platform: "Mobile App",
      status: "Active",
    },
  ];

  const COLORS = ["#0b1d2d", "#276562", "#C89D5A", "#C69D5FAD"];

  return (
    <div className={`dashboard ${isDarkMode ? "dark" : ""}`}>
      <header className="dashboard-header">
        <h1>Welcome back, Admin</h1>
      </header>
      <div className="dashboard-body">
      <div className="sidebar-container">
          <Sidebar />
        </div>
        <div className="dashboard-content">
          <section className="dashboard-stats">
            <div className="card">
              <h3>Total Leads</h3>
              <p>1,234+</p>
            </div>
            <div className="card">
              <h3>Active Leads</h3>
              <p>56+</p>
            </div>
            <div className="card">
              <h3>Tasks Completed</h3>
              <p>4,780+</p>
            </div>
            <div className="card">
              <h3>New Users</h3>
              <p>124+</p>
            </div>
          </section>

          <section className="dashboard-chart-section">
            <h2>Analytics Overview</h2>
            <div className="chart-grid">
              <div className="chart-item">
                <h3>Leads Overview</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-item">
                <h3>Total Messages/Queries</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={barData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="Messages" fill="#276562" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* ✅ Corrected Lead Details Table */}
          <section className="lead-details-section">
            <h2>Lead Details</h2>
            <div className="lead-details-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Platform</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leadDetails.map((lead, index) => (
                    <tr key={index}>
                      <td>{lead.name}</td>
                      <td>{lead.phone}</td>
                      <td>{lead.email}</td>
                      <td>{lead.platform}</td>
                      <td>{lead.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
