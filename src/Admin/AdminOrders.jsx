import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function AdminOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch("https://iphone-store-backend-1qex.onrender.com/api/orders", {
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Orders lama soo heli karin");
      }

      setOrders(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `https://iphone-store-backend-1qex.onrender.com/api/orders/${id}/status`,
        {
          method: "PATCH",
          headers,
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status lama beddelin");
      }

      setMessage("Order status updated!");
      fetchOrders();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Ma hubtaa inaad tirtirayso order-kan?")) return;

    try {
      const response = await fetch(
        `https://iphone-store-backend-1qex.onrender.com/api/orders/${id}`,
        {
          method: "DELETE",
          headers,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order lama tirtirin");
      }

      setMessage("Order deleted!");
      fetchOrders();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="admin-page">
      <h1>Manage Orders</h1>
      <p>{message}</p>

      {orders.length === 0 ? (
        <h3>No orders available.</h3>
      ) : (
        orders.map((order) => (
          <div className="admin-item admin-order" key={order._id}>
            <h3>Order #{order._id.slice(-6)}</h3>

            <p><strong>Customer:</strong> {order.fullName}</p>
            <p><strong>Phone:</strong> {order.phone}</p>
            <p><strong>Address:</strong> {order.address}</p>
            <p><strong>Total:</strong> ${order.totalPrice}</p>
            <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>

            <h4>Products</h4>
            {order.products.map((item, index) => (
              <p key={index}>
                {item.product?.name || "Product"} -
                Quantity: {item.quantity} -
                ${item.price}
              </p>
            ))}

            <label>Order Status</label>

            <select
              value={order.status}
              onChange={(e) => updateStatus(order._id, e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <button onClick={() => deleteOrder(order._id)}>
              Delete Order
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminOrders;