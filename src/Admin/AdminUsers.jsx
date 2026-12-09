import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const API = "https://iphone-store-backend-1qex.onrender.com/api/users";

function AdminUsers() {
  const { token, user } = useAuth();

  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchUsers = async () => {
    try {
      const response = await fetch(API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Users lama soo heli karin");
      }

      setUsers(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchUsers();
  }, [token]);

  const handleDelete = async (id) => {
    if (user?._id === id) {
      setMessage("Ma tirtiri kartid account-ka aad hadda isticmaalayso.");
      return;
    }

    const confirmDelete = window.confirm(
      "Ma hubtaa inaad rabto inaad user-kan tirtirto?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      setMessage("");

      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "User lama tirtirin");
      }

      setUsers((previousUsers) =>
        previousUsers.filter((item) => item._id !== id)
      );

      setMessage("User successfully deleted!");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <h2 className="admin-message">Loading users...</h2>;
  }

  return (
    <div className="admin-page">
      <h1>Manage Users</h1>

      {message && (
        <p className="admin-message">{message}</p>
      )}

      <h3>Total Users: {users.length}</h3>

      <div className="admin-list">
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          users.map((item) => (
            <div className="admin-item" key={item._id}>
              <div className="admin-user-info">
                <h3>{item.name}</h3>
                <p>{item.email}</p>
                <p>
                  Role: <strong>{item.role}</strong>
                </p>
              </div>

              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDelete(item._id)}
                disabled={
                  deletingId === item._id ||
                  user?._id === item._id
                }
              >
                {deletingId === item._id
                  ? "Deleting..."
                  : user?._id === item._id
                  ? "Your Account"
                  : "Delete"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminUsers;