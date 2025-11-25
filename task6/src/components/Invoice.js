import React from 'react';
import './Invoice.css';

const Invoice = ({ order, onClose, onPrint }) => {
  const invoiceData = {
    invoiceNumber: 'INV-789456',
    invoiceDate: 'Nov 15, 2023',
    dueDate: 'Nov 15, 2023',
    items: order?.items || [
      { id: 1, name: 'Wireless Headphones', quantity: 1, price: 79.99 },
      { id: 2, name: 'Phone Case', quantity: 2, price: 15.99 }
    ],
    subtotal: 111.97,
    tax: 13.44,
    shipping: 0,
    total: 125.41
  };

  const handlePrint = () => {
    window.print();
    if (onPrint) onPrint();
  };

  return (
    <div className="invoice-container">
      <div className="invoice-actions">
        <button onClick={onClose} className="btn-secondary">
          ← Back
        </button>
        <button onClick={handlePrint} className="btn-primary">
          🖨️ Print Invoice
        </button>
      </div>

      <div className="invoice-content">
        <div className="invoice-header">
          <div className="company-info">
            <h1>ShopApp</h1>
            <p>123 Business Street</p>
            <p>City, State 12345</p>
            <p>contact@shopapp.com</p>
            <p>(555) 123-4567</p>
          </div>
          <div className="invoice-info">
            <h2>INVOICE</h2>
            <table className="invoice-meta">
              <tbody>
                <tr>
                  <td>Invoice #:</td>
                  <td>{invoiceData.invoiceNumber}</td>
                </tr>
                <tr>
                  <td>Order #:</td>
                  <td>{order?.orderNumber || 'OR-123456'}</td>
                </tr>
                <tr>
                  <td>Invoice Date:</td>
                  <td>{invoiceData.invoiceDate}</td>
                </tr>
                <tr>
                  <td>Due Date:</td>
                  <td>{invoiceData.dueDate}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="billing-section">
          <div className="billing-address">
            <h3>Bill To:</h3>
            <p>{order?.customerName || 'John Doe'}</p>
            <p>
              {order?.shippingAddress
                ? `${order.shippingAddress.fullName}, ${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}`
                : '123 Main St, City, State 12345'
              }
            </p>
            <p>{order?.customerEmail || 'john.doe@example.com'}</p>
          </div>
        </div>

        <div className="invoice-items">
          <table className="items-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>${(item.quantity * item.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="invoice-totals">
          <table className="totals-table">
            <tbody>
              <tr>
                <td>Subtotal:</td>
                <td>${invoiceData.subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Tax (12%):</td>
                <td>${invoiceData.tax.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Shipping:</td>
                <td>${invoiceData.shipping.toFixed(2)}</td>
              </tr>
              <tr className="total-row">
                <td>Total:</td>
                <td>${invoiceData.total.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="invoice-footer">
          <div className="payment-info">
            <h4>Payment Information</h4>
            <p>Payment Method: {order?.paymentMethod || 'Credit Card'}</p>
            <p>Payment Status: <span className="status-paid">Paid</span></p>
          </div>
          <div className="thank-you">
            <p>Thank you for your business!</p>
          </div>
        </div>

        <div className="invoice-notes">
          <p><strong>Notes:</strong> This is a computer-generated invoice and does not require a physical signature.</p>
        </div>
      </div>
    </div>
  );
};

export default Invoice;