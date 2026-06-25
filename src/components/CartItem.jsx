import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
} from "../store/CartSlice";

function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert("Coming Soon! Thank you for shopping at Paradise Nursery 🌿");
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h1>Your Cart is Empty</h1>
        <button className="continue-btn" onClick={() => onNavigate("products")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>🛒 Your Shopping Cart</h1>

      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div className="cart-item-info">
            <h3>{item.name}</h3>
            <p>Unit price: ${item.price.toFixed(2)}</p>
            <p>
              <strong>Total: ${(item.price * item.quantity).toFixed(2)}</strong>
            </p>
            <div className="cart-item-controls">
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
              <button
                className="delete-btn"
                onClick={() => dispatch(removeItem(item.id))}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <h2>Total: ${totalCost.toFixed(2)}</h2>
        <button className="continue-btn" onClick={() => onNavigate("products")}>
          Continue Shopping
        </button>
        <button className="checkout-btn" onClick={handleCheckout}>
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartItem;