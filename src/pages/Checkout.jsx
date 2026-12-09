import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Checkout() {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();
  const { token } = useAuth();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentPhone, setPaymentPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError("");

    if (!token) {
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://iphone-store-backend-1qex.onrender.com/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            fullName,
            phone,
            address,
            products: cart.map((item) => ({
              product: item._id,
              quantity: item.quantity,
            })),
            paymentMethod: "EVC Plus",
            paymentPhone,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Checkout failed");
      }

      clearCart();
      alert(data.message || "Order created successfully!");
      navigate("/my-orders");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-message">
        <h2>Your Cart is Empty</h2>
        <Link to="/products">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <form className="checkout-form" onSubmit={handleCheckout}>
        <h1>Checkout</h1>
        <p>Complete your delivery and payment details.</p>

        {error && <div className="form-error">{error}</div>}

        <label>Full Name</label>
        <input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your full name"
          required
        />

        <label>Contact Phone</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Your phone number"
          required
        />

        <label>Delivery Address</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Your delivery address"
          required
        />

        <label>Payment Method</label>
        <input value="EVC Plus (Simulation)" readOnly />

        <label>EVC Plus Payment Phone</label>
        <input
          value={paymentPhone}
          onChange={(e) => setPaymentPhone(e.target.value)}
          placeholder="61XXXXXXX"
          pattern="61[0-9]{7}"
          title="Enter a number starting with 61 followed by 7 digits"
          required
        />

        <div className="checkout-total">
          <span>Total</span>
          <strong>${totalPrice.toFixed(2)}</strong>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Place Order"}
        </button>

        <p className="simulation-note">
          Demo payment only. No real money will be charged.
        </p>
      </form>
    </div>
  );
}

export default Checkout;