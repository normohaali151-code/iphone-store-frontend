import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h1>Your Cart is Empty</h1>
        <p>You haven't added any iPhones yet.</p>
        <Link to="/products">Explore Products</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <p>Review your selected iPhones.</p>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <div className="cart-item-image">
                <span></span>
              </div>

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>{item.model} · {item.storage}</p>
                <p>Color: {item.color}</p>
                <strong>${item.price}</strong>

                <div className="quantity-controls">
                  <button
                    onClick={() => decreaseQuantity(item._id)}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item._id)}
                    disabled={item.quantity >= item.stock}
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-cart-btn"
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove
                </button>
              </div>

              <strong className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div>
            <span>Subtotal</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>

          <div>
            <span>Delivery</span>
            <strong>To be confirmed</strong>
          </div>

          <hr />

          <div className="cart-grand-total">
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>

          <Link to="/checkout" className="checkout-link">
            Proceed to Checkout
          </Link>

          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;