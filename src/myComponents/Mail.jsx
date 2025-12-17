import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa"; // Back icon import
import "./Mail.css";

const Mail = () => {
  const [emails, setEmails] = useState([
    {
      id: 1,
      sender: "reception@hospital.com",
      subject: "Appointment Confirmation",
      content: "Your appointment with Dr. Smith is confirmed for March 12 at 10:00 AM.",
      read: false,
    },
    {
      id: 2,
      sender: "lab@hospital.com",
      subject: "Lab Test Results Ready",
      content: "Your lab test results are now available in the patient portal.",
      read: true,
    },
    {
      id: 3,
      sender: "billing@hospital.com",
      subject: "Invoice for Recent Visit",
      content: "Your invoice for the recent hospital visit is attached. Please review and make payment.",
      read: false,
    },
  ]);

  const [sentEmails, setSentEmails] = useState([]);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [composeMode, setComposeMode] = useState(false);
  const [newEmail, setNewEmail] = useState({
    to: "",
    subject: "",
    content: "",
  });
  const [activeTab, setActiveTab] = useState("inbox"); // "inbox" or "sent"

  const openEmail = (email) => {
    setSelectedEmail(email);
    setEmails(
      emails.map((mail) =>
        mail.id === email.id ? { ...mail, read: true } : mail
      )
    );
  };

  const handleComposeChange = (e) => {
    setNewEmail({ ...newEmail, [e.target.name]: e.target.value });
  };

  const sendEmail = () => {
    if (newEmail.to && newEmail.subject && newEmail.content) {
      const sentEmail = {
        id: sentEmails.length + 1,
        sender: "ramacarepolyclinic@example.com",
        to: newEmail.to,
        subject: newEmail.subject,
        content: newEmail.content,
        read: false,
      };
      setSentEmails([...sentEmails, sentEmail]);
      setNewEmail({ to: "", subject: "", content: "" });
      setComposeMode(false);
    } else {
      alert("Please fill out all fields.");
    }
  };

  return (
    <div className="mail-container">
      <header>
        <h1>Mail</h1>
      </header>
      <button className="compose-btn" onClick={() => setComposeMode(true)}>
        Compose
      </button>

      <div className="mail-body">
        <aside className="inbox">
          <div className="tabs">
            <button
              className={activeTab === "inbox" ? "active" : ""}
              onClick={() => setActiveTab("inbox")}
            >
              Inbox
            </button>
            <button
              className={activeTab === "sent" ? "active" : ""}
              onClick={() => setActiveTab("sent")}
            >
              Sent
            </button>
          </div>
        </aside>

        <main className="email-content">
          {selectedEmail ? (
            <div>
              <button className="back-btn" onClick={() => setSelectedEmail(null)}>
                <FaArrowLeft /> {/* Back icon */}
              </button>
              <h3>{selectedEmail.subject}</h3>
              <p><strong>From:</strong> {selectedEmail.sender}</p>
              {selectedEmail.to && <p><strong>To:</strong> {selectedEmail.to}</p>}
              <p>{selectedEmail.content}</p>
            </div>
          ) : (
            <>
              <h1>{activeTab === "inbox" ? "Inbox" : "Sent"}</h1>
              {activeTab === "inbox"
                ? emails.map((email) => (
                    <div
                      key={email.id}
                      className={`email-preview ${email.read ? "read" : "unread"}`}
                      onClick={() => openEmail(email)}
                    >
                      <p className="sender">{email.sender}</p>
                      <p className="subject">{email.subject}</p>
                    </div>
                  ))
                : sentEmails.map((email) => (
                    <div
                      key={email.id}
                      className={`email-preview ${email.read ? "read" : "unread"}`}
                      onClick={() => openEmail(email)}
                    >
                      <p className="sender">To: {email.to}</p>
                      <p className="subject">{email.subject}</p>
                    </div>
                  ))}
            </>
          )}
        </main>
      </div>

      {composeMode && (
        <div className="compose-modal">
          <h2>Compose New Email</h2>
          <input
            type="text"
            name="to"
            placeholder="To"
            value={newEmail.to}
            onChange={handleComposeChange}
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={newEmail.subject}
            onChange={handleComposeChange}
          />
          <textarea
            name="content"
            placeholder="Message"
            value={newEmail.content}
            onChange={handleComposeChange}
          ></textarea>
          <button onClick={sendEmail}>Send</button>
          <button className="cancel" onClick={() => setComposeMode(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default Mail;