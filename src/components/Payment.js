import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Payment() {
  // Receive cartItems and totalPrice from Checkout.js via useLocation
  const location = useLocation();
  const cartItems = location.state?.cartItems || [];
  const totalPrice = location.state?.totalPrice || 0;

  const [paymentDetails, setPaymentDetails] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert("✅ Payment successful! Order confirmed.");
    // Here you can also clear cart in App.js if needed
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h2 className="mb-4 text-center">💳 Payment</h2>
      <div className="card p-4 shadow-sm">
        <h5 className="mb-3">Total Amount: ₹{totalPrice}</h5>

        <form onSubmit={handlePayment}>
          <div className="mb-3">
            <label className="form-label">Cardholder Name</label>
            <input
              type="text"
              name="name"
              value={paymentDetails.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Name on card"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Card Number</label>
            <input
              type="text"
              name="cardNumber"
              value={paymentDetails.cardNumber}
              onChange={handleChange}
              className="form-control"
              placeholder="1234 5678 9012 3456"
              required
            />
          </div>

          <div className="row mb-3">
            <div className="col">
              <label className="form-label">Expiry Date</label>
              <input
                type="text"
                name="expiry"
                value={paymentDetails.expiry}
                onChange={handleChange}
                className="form-control"
                placeholder="MM/YY"
                required
              />
            </div>
            <div className="col">
              <label className="form-label">CVV</label>
              <input
                type="text"
                name="cvv"
                value={paymentDetails.cvv}
                onChange={handleChange}
                className="form-control"
                placeholder="123"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-success w-100">
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}
