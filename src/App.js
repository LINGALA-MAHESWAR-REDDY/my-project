import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Register from "./components/Register";
import Payment from "./components/Payment";

export default function App() {
  const [cartItems, setCartItems] = useState([]);

  // Add item to cart
  const addToCart = (food) => {
    const exists = cartItems.find((item) => item.id === food.id);
    if (exists) {
      setCartItems(
        cartItems.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...food, quantity: 1 }]);
    }
  };

const updateQuantity = (id, change) => {
  setCartItems(prev =>
    prev
      .map(item => item.id === id ? {...item, quantity: item.quantity + change} : item)
      .filter(item => item.quantity > 0) // remove items with 0 quantity
  );
};



  // Remove item
  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  return (
    <Router>
      <Navbar cartCount={cartItems.reduce((a, i) => a + i.quantity, 0)} />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                updateQuantity={updateQuantity}
                removeItem={removeItem}
              />
            }
          />
          <Route
            path="/checkout"
            element={<Checkout cartItems={cartItems} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/payment" element={<Payment />} />

        </Routes>
      </div>
    </Router>
  );
}
