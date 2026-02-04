import React from "react";
import Properties from "./Properties";

function Parent({ addToCart }) {
  return (
    <div className="container mt-4">
      <div className="row">
        <Properties 
          name="Mahesh" 
          gender="Male" 
          address="Hyderabad"
          addToCart={addToCart}
        />
        <Properties 
          name="Anjali" 
          gender="Female" 
          address="Bangalore"
          addToCart={addToCart}
        />
        <Properties 
          name="Rajesh" 
          gender="Male" 
          address="Chennai"
          addToCart={addToCart}
        />
      </div>
    </div>
  );
}

export default Parent;
