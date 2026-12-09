import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyOrders() {
  const { token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(
          "https://iphone-store-backend-1qex.onrender.com/api/orders/my-orders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load orders");
        }

        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [token]);

  if (!token) {
    return (
      <div className="orders-message">
        <h2>Please login to view your orders.</h2>
        <Link to="/login">Login</Link>
      </div>
    );
  }

  if (loading) return <h2 className="orders-message">Loading orders...</h2>;

  if (error) return <h2 className="orders-message">{error}</h2>;

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      <p>Track your purchases and order status.</p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No Orders Yet</h2>
          <p>Your orders will appear here after checkout.</p>
          <Link to="/products">Explore Products</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-header">
                <h3>Order #{order._id.slice(-6)}</h3>
                <span className={`order-status ${order.status}`}>
                  {order.status}
                </span>
              </div>

              <p><strong>Name:</strong> {order.fullName}</p>
              <p><strong>Phone:</strong> {order.phone}</p>
              <p><strong>Address:</strong> {order.address}</p>

              <h4>Products</h4>

              {order.products.map((item, index) => (
                <div className="order-product" key={index}>
                  <span>
                    {item.product?.name || "Product"} × {item.quantity}
                  </span>
                  <span>${item.price * item.quantity}</span>
                </div>
              ))}

              <h3 className="order-total">
                Total: ${order.totalPrice}
              </h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;