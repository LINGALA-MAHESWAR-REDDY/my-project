import React from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout({ cartItems }) {
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleConfirmOrder = () => {
    // You can also pass cart details if needed
    navigate("/payment", { state: { cartItems, totalPrice } });
  };

  return (
    <div className="col-md-8 offset-md-2">
      <h2 className="mb-4 text-center">✅ Checkout</h2>

      {cartItems.length === 0 ? (
        <div className="alert alert-warning text-center">
          No items to checkout!
        </div>
      ) : (
        <div className="card p-4 shadow-sm">
          <h5 className="mb-3">Order Summary</h5>
          <ul className="list-group mb-3">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {item.name} (x{item.quantity})
                <span>₹{item.price * item.quantity}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-end">
            Total: <strong>₹{totalPrice}</strong>
          </h4>

          <button
            className="btn btn-primary w-100 mt-3"
            onClick={handleConfirmOrder}
          >
            Confirm Order
          </button>
        </div>
      )}
    </div>
  );
}
