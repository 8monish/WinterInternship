import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:3000/api/users";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [role, setRole] = useState("student");
  const [image, setImage] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setEmail("");
    setAge("");
    setRole("student");
    setImage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("age", age);
    formData.append("role", role);
    if (image) {
      formData.append("image", image);
    }

    try {
      if (editingId) {
        const res = await axios.put(`${API_URL}/${editingId}`, formData);
        setMessage(res.data.message || "User updated");
      } else {
        const res = await axios.post(API_URL, formData);
        setMessage(res.data.message || "User created");
      }
      resetForm();
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (user) => {
    setEditingId(user._id);
    setName(user.name);
    setEmail(user.email);
    setAge(String(user.age));
    setRole(user.role);
    setImage(null);
    setMessage("");
    setError("");
  };

  const handleDelete = async (id) => {
    setMessage("");
    setError("");
    try {
      const res = await axios.delete(`${API_URL}/${id}`, {
        data: { role: "admin" },
      });
      setMessage(res.data.message || "User deleted");
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="container">
      <h1>User Management</h1>

      {message && <p className="msg success">{message}</p>}
      {error && <p className="msg error">{error}</p>}

      <form className="user-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit User" : "Add User"}</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0] || null)}
        />

        <div className="form-actions">
          <button type="submit">{editingId ? "Update" : "Create"}</button>
          {editingId && (
            <button type="button" className="secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2>Users ({users.length})</h2>
      {loading ? (
        <p>Loading...</p>
      ) : users.length === 0 ? (
        <p>No users yet.</p>
      ) : (
        <ul className="user-list">
          {users.map((u) => (
            <li key={u._id} className="user-card">
              {u.imageUrl && (
                <img src={u.imageUrl} alt={u.name} className="avatar" />
              )}
              <div className="user-info">
                <strong>{u.name}</strong> ({u.role})
                <div>{u.email}</div>
                <div>Age: {u.age}</div>
              </div>
              <div className="card-actions">
                <button type="button" onClick={() => handleEdit(u)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => handleDelete(u._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
