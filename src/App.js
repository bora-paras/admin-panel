import React from "react";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import "./App.css";
import Login from "./myComponents/Login";
import SignUp from "./myComponents/SignUp";
import Dashboard from "./myComponents/Dashboard";
import Footer from "./myComponents/Footer";
import LeadDashboard from "./myComponents/LeadDashboard";
import DealDashboard from "./myComponents/DealDashboard";
import SocialMedia from "./myComponents/SocialMedia";
import Instagram from "./myComponents/Instagram";
import Twitter from "./myComponents/Twitter";
import LinkedIn from "./myComponents/LinkedIn";
import GoogleAnalytics from "./myComponents/GoogleAnalytics";
import FacebookMessages from "./myComponents/FacebookMessages";
import Invoice from "./myComponents/Invoice";
import Invoice1 from "./myComponents/Invoice1";
import AccountSetting from "./myComponents/AccountSetting";
import Mail from "./myComponents/Mail";
import Header from "./myComponents/Header";
import Notifications from "./myComponents/Notifications";
import Sidebar from "./myComponents/Sidebar";
// import A from "./myComponents/A";

function App() {
  return (
    <Router>
      <div className="app-body">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/admindashboard"
            element={
              <>
                <Header />
                <Dashboard />
                <Footer />
              </>
            }
          />

          <Route path="/signup" element={<SignUp />} />
          {/* <Route
            path="/admindashboard"
            element={
              <>
                <Dashboard />
                <Footer />
              </>
            }
          /> */}
          <Route
            path="/leads"
            element={
              <>
                <Header />
                <LeadDashboard />
                <Footer />
              </>
            }
          />
          <Route
            path="/deals"
            element={
              <>
                <DealDashboard />
                <Footer />
              </>
            }
          />
          <Route
            path="/socialmedia"
            element={
              <>
                <SocialMedia />
                <Footer />
              </>
            }
          />
          <Route
            path="/instagram/messages"
            element={
              <>
                <Instagram />
                <Footer />
              </>
            }
          />
          <Route
            path="/twitter"
            element={
              <>
                <Twitter />
                <Footer />
              </>
            }
          />
          <Route
            path="/linkedin"
            element={
              <>
                <LinkedIn />
                <Footer />
              </>
            }
          />

          <Route
            path="/googleanalytics"
            element={
              <>
                <GoogleAnalytics />
                <Footer />
              </>
            }
          />
          <Route
            path="/facebook/messages"
            element={
              <>
                <FacebookMessages />
                <Footer />
              </>
            }
          />
          <Route
            path="/invoices"
            element={
              <>
                <Invoice />
                <Footer />
              </>
            }
          />
          <Route
            path="/invoice1"
            element={
              <>
                <Invoice1 />
                <Footer />
              </>
            }
          />
          <Route
            path="/accountsetting"
            element={
              <>
                <AccountSetting />
                <Footer />
              </>
            }
          />
          <Route
            path="/mail"
            element={
              <>
                <Mail />
                <Footer />
              </>
            }
          />
          <Route
            path="/header"
            element={
              <>
                <Header />
                <Footer />
              </>
            }
          />
          <Route
            path="/notifications"
            element={
              <>
                <Notifications />
                <Footer />
              </>
            }
          />
          <Route
            path="/account"
            element={
              <>
                <Header />
                <AccountSetting />
                <Footer />
              </>
            }
          />
          <Route path="/sidebar" element={<Sidebar />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
