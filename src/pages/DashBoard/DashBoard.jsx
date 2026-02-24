import React, { useState } from "react";
import "./DashBoard.css";
import Sidebar from "../../component/sidebar/Sidebar";
import Navbar from "../../component/Navbar/Navbar";
import Userform from "../../component/userForm/Userform";
import UserTable from "../../component/userTable.jsx/UserTable";

function DashBoard() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">
          <Userform
            users={users}
            setUsers={setUsers}
            setEditUser={setEditUser}
            editUser={editUser}
          />

          <UserTable
            users={users}
            setUsers={setUsers}
            setEditUser={setEditUser}
          />
        </div>
      </div>
    </div>
  );
}

export default DashBoard;
