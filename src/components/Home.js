import React from "react";

export default function Home({ addToCart }) {
  const foodItems = [
    { id: 1, name: "Chicken Biryani", price: 180 },
    { id: 2, name: "Veg Burger", price: 120 },
    { id: 3, name: "Paneer Roll", price: 150 },
  ];

  return (
    <div className="col-md-10 offset-md-1">
      <h2 className="mb-4 text-center">🍴 Food Menu</h2>
      <div className="row">
        {foodItems.map((food) => (
          <div key={food.id} className="col-md-4 mb-3">
            <div className="card shadow-sm p-3">
              <h5>{food.name}</h5>
              <p>Price: ₹{food.price}</p>
              <button
                className="btn btn-primary"
                onClick={() => addToCart(food)}
              >
                Add to Cart 🛒
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
