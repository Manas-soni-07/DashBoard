import React from 'react'
import "./Sidebar.css"

function Sidebar() {
  return (
   <div className="sidebar">
<h2 className="sidebar-title">Admin Panel</h2>
<ul className="sidebar-menu">
<li className="menu-item active">Dashboard</li>
<li className="menu-item">Users</li>
<li className="menu-item">Settings</li>
</ul>
</div>
  )
}

export default Sidebar