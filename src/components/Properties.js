import React from "react";

function Properties({ name, gender, address, addToCart }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">Gender: {gender}</p>
          <p className="card-text">Address: {address}</p>
          <button 
            className="btn btn-success"
            onClick={addToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Properties;
