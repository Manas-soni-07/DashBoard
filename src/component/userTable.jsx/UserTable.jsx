import React from "react";

function UserTable({ users, setUsers, setEditUser }) {
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>User List</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="3" style={styles.empty}>No users found</td>
            </tr>
          ) : (
            users.map((u) => (
              <tr key={u.id} style={styles.tr}>
                <td style={styles.td}>{u.name}</td>
                <td style={styles.td}>{u.email}</td>
                <td style={styles.td}>
                  <button
                    style={{ ...styles.btn, ...styles.editBtn }}
                    onClick={() => setEditUser(u)}
                  >
                    Edit
                  </button>
                  <button
                    style={{ ...styles.btn, ...styles.deleteBtn }}
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginTop: "20px",
  },
  title: {
    marginBottom: "15px",
    fontSize: "18px",
    fontWeight: "600",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "12px",
    backgroundColor: "#f1f5f9",
    fontSize: "14px",
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "14px",
  },
  tr: {
    transition: "background 0.2s",
  },
  btn: {
    padding: "6px 12px",
    marginRight: "8px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "13px",
  },
  editBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
  },
  deleteBtn: {
    backgroundColor: "#dc2626",
    color: "#ffffff",
  },
  empty: {
    textAlign: "center",
    padding: "20px",
    color: "#64748b",
  },
};

export default UserTable;
