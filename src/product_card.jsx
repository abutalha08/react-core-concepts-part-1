import React from "react";

function ProductCard(props) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h2>{props.name}</h2>
      <p>Price: ${props.price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
