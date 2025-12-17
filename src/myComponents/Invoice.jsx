import React, { useState } from "react";
import "./Invoice.css";
import Logo from "./images/logo-removebg-preview.png";
import { useNavigate } from 'react-router-dom'; 
const Invoice = () => {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: "101138",
    date: "January 1, 2025",
    amountDue: 600.0,
    items: [
      {
        item: "Front End Consultation",
        description: "Experience Review",
        price: 600.0, 
      },
    ],
    amountPaid: 0.0,
  });
  const navigate = useNavigate();

  const updateItem = (index, field, value) => {
    const updatedItems = invoiceData.items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    setInvoiceData({ ...invoiceData, items: updatedItems });
  };

  const addItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [
        ...invoiceData.items,
        { item: "", description: "", price: 0 }, 
      ],
    });
  };

  const removeItem = (index) => {
    const updatedItems = invoiceData.items.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, items: updatedItems });
  };

  const handleSaveAndSend = () => {
    
    localStorage.setItem("invoiceData", JSON.stringify(invoiceData));
    alert("Invoice saved successfully!");

  
    alert("Invoice sent successfully!");
    navigate('/invoice1');
    console.log("Invoice Data:", invoiceData); 
   
    
  };

  

  return (
    <div className="invoice-container">
      <header>
        <h1>Invoice</h1>
      </header>
      <address contentEditable>
        <p>Jonathan Neal</p>
        <p>101 E. Chapman Ave, Orange, CA 92866</p>
        <p>(800) 555-1234</p>
      </address>

      <article>
        <div className="content">
          <div className="imginvoice">
            <img src={Logo} alt="Logo" />
          </div>
          <table className="meta">
            <tbody>
              <tr>
                <th>Invoice #</th>
                <td contentEditable>{invoiceData.invoiceNumber}</td>
              </tr>
              <tr>
                <th>Date</th>
                <td contentEditable>{invoiceData.date}</td>
              </tr>
              <tr>
                <th>Amount Due</th>
                <td>${invoiceData.amountDue.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <table className="inventory">
          <thead>
            <tr>
              <th>Item</th>
              <th>Description</th>
              <th>Due Date</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index}>
                <td contentEditable>{item.item}</td>
                <td contentEditable>{item.description}</td>
                <td>
                  <input
                    type="date"
                    value={item.date || ""}
                    onChange={(e) => updateItem(index, "date", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) =>
                      updateItem(index, "price", parseFloat(e.target.value))
                    }
                  />
                </td>
                <td>
                  <button onClick={() => removeItem(index)}>-</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={addItem}>+</button>

        <table className="balance">
          <tbody>
            <tr>
              <th>Total</th>
              <td>
                $
                {invoiceData.items
                  .reduce((acc, item) => acc + item.price, 0)
                  .toFixed(2)}
              </td>
            </tr>
            <tr>
              <th>Amount Paid</th>
              <td>
                <input
                  type="number"
                  value={invoiceData.amountPaid}
                  onChange={(e) =>
                    setInvoiceData({
                      ...invoiceData,
                      amountPaid: parseFloat(e.target.value),
                    })
                  }
                />
              </td>
            </tr>
            <tr>
              <th>Balance Due</th>
              <td>
                $
                {(
                  invoiceData.items.reduce((acc, item) => acc + item.price, 0) -
                  invoiceData.amountPaid
                ).toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      </article>

      
      <div className="actions">
        <button onClick={handleSaveAndSend}>Save & Send</button>
        <button>Back</button>
      </div>
    </div>
  );
};

export default Invoice;