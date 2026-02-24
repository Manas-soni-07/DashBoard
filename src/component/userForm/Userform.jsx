import { useState, useEffect } from "react";

function UserForm({ users, setUsers, editUser, setEditUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
    }
  }, [editUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editUser) {
      setUsers(
        users.map((u) =>
          u.id === editUser.id ? { ...u, name, email } : u
        )
      );
      setEditUser(null);
    } else {
      setUsers([...users, { id: Date.now(), name, email }]);
    }

    setName("");
    setEmail("");
  };

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <h2 style={styles.title}>{editUser ? "Edit User" : "Add User"}</h2>

      <input
        style={styles.input}
        type="text"
        placeholder="User Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        style={styles.input}
        type="email"
        placeholder="User Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button style={styles.button} type="submit">
        {editUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}

const styles = {
  form: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "400px",
    marginBottom: "20px",
  },
  title: {
    marginBottom: "10px",
    fontSize: "18px",
    fontWeight: "600",
  },
  input: {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    backgroundColor: "#16a34a",
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
  },
};

export default UserForm;