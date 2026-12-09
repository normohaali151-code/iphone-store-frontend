import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const { token } = useAuth();

  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    sales: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [productsRes, ordersRes, usersRes] =
          await Promise.all([
            fetch("https://iphone-store-backend-1qex.onrender.com/api/products", { headers }),
            fetch("https://iphone-store-backend-1qex.onrender.com/api/orders", { headers }),
            fetch("https://iphone-store-backend-1qex.onrender.com/api/users", { headers }),
          ]);

        if (!productsRes.ok || !ordersRes.ok || !usersRes.ok) {
          throw new Error("Unable to load admin statistics");
        }

        const products = await productsRes.json();
        const orders = await ordersRes.json();
        const users = await usersRes.json();

        const sales = orders.reduce(
          (total, order) => total + Number(order.totalPrice || 0),
          0
        );

        setStats({
          products: products.length,
          orders: orders.length,
          users: users.length,
          sales,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchStats();
  }, [token]);

  if (loading) return <h2>Loading dashboard...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Welcome to your iPhone Store admin panel.</p>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Products</h3>
          <h2>{stats.products}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Total Orders</h3>
          <h2>{stats.orders}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Total Users</h3>
          <h2>{stats.users}</h2>
        </div>

        <div className="admin-stat-card">
          <h3>Total Sales</h3>
          <h2>${stats.sales.toFixed(2)}</h2>
        </div>
      </div>

      <div className="admin-dashboard-links">
        <Link to="/admin/products">Manage Products</Link>
        <Link to="/admin/orders">Manage Orders</Link>
        <Link to="/admin/users">Manage Users</Link>
      </div>
    </div>
  );
}

export default AdminDashboard;