// import { NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext.jsx";
// import "../../styles/Sidebar.css";

// const allMenuItems = [
//   { path: "/dashboard",    label: "Dashboard",   icon: "📊", roles: ["EMPLOYEE","MANAGER","FINANCE","ADMIN"] },
//   { path: "/expenses",     label: "My Expenses", icon: "💰", roles: ["EMPLOYEE","MANAGER","FINANCE","ADMIN"] },
//   { path: "/expenses/new", label: "New Expense", icon: "➕", roles: ["EMPLOYEE","MANAGER","FINANCE","ADMIN"] },
//   { path: "/receipts/scan",label: "Scan Receipt",icon: "🧾", roles: ["EMPLOYEE","MANAGER","FINANCE","ADMIN"] },
//   { path: "/approvals",    label: "Approvals",   icon: "✅", roles: ["MANAGER","FINANCE","ADMIN"] },
//   { path: "/reports",      label: "Reports",     icon: "📈", roles: ["MANAGER","FINANCE","ADMIN"] },
//   { path: "/profile",      label: "My Profile",  icon: "👤", roles: ["EMPLOYEE","MANAGER","FINANCE","ADMIN"] },
// ];

// export default function Sidebar({ isOpen }) {
//   const { user } = useAuth();

//   const menuItems = allMenuItems.filter(item =>
//     item.roles.includes(user?.role)
//   );

//   return (
//     <aside
//       className="sidebar"
//       style={{ width: isOpen ? "240px" : "0px" }}
//     >
//       <div className="sidebar-nav-label">
//         <p>Navigation</p>
//       </div>

//       <nav className="sidebar-nav">
//         {menuItems.map(item => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               `sidebar-link${isActive ? " active" : ""}`
//             }
//           >
//             <span className="sidebar-link-icon">{item.icon}</span>
//             <span>{item.label}</span>
//           </NavLink>
//         ))}
//       </nav>

//       <div className="sidebar-footer">
//         <p className="sidebar-footer-label">Department</p>
//         <p className="sidebar-footer-value">
//           {user?.department || "Not assigned"}
//         </p>
//       </div>
//     </aside>
//   );
// }

// import { NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext.jsx";
// import "../../styles/Sidebar.css";

// export default function Sidebar({ isOpen }) {
//   const { user } = useAuth();

//   let menuItems = [];

//   if (user?.role === "ADMIN") {
//     // Admin Menu
//     menuItems = [
//       {
//         path: "/admin",
//         label: "Dashboard",
//         icon: "📊",
//       },
//       {
//         path: "/admin/employees",
//         label: "Employees",
//         icon: "👥",
//       },
//       {
//         path: "/reports",
//         label: "Reports",
//         icon: "📈",
//       },
//       {
//         path: "/profile",
//         label: "Profile",
//         icon: "👤",
//       },
//     ];
//   } else {
//     // Employee / Manager / Finance Menu
//     menuItems = [
//       {
//         path: "/dashboard",
//         label: "Dashboard",
//         icon: "📊",
//       },
//       {
//         path: "/expenses",
//         label: "My Expenses",
//         icon: "💰",
//       },
//       {
//         path: "/expenses/new",
//         label: "New Expense",
//         icon: "➕",
//       },
//       {
//         path: "/receipts/scan",
//         label: "Scan Receipt",
//         icon: "🧾",
//       },
//       ...(user?.role === "MANAGER" ||
//       user?.role === "FINANCE"
//         ? [
//             {
//               path: "/approvals",
//               label: "Approvals",
//               icon: "✅",
//             },
//             {
//               path: "/reports",
//               label: "Reports",
//               icon: "📈",
//             },
//           ]
//         : []),
//       {
//         path: "/profile",
//         label: "My Profile",
//         icon: "👤",
//       },
//     ];
//   }

//   return (
//     <aside
//       className="sidebar"
//       style={{ width: isOpen ? "240px" : "0px" }}
//     >
//       <h3 className="sidebar-title">MENU</h3>

//       <nav className="sidebar-nav">
//         {menuItems.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               `sidebar-link${isActive ? " active" : ""}`
//             }
//           >
//             <span className="sidebar-link-icon">{item.icon}</span>
//             <span>{item.label}</span>
//           </NavLink>
//         ))}
//       </nav>

//       <div className="sidebar-footer">
//         <p className="sidebar-footer-label">Department</p>
//         <p className="sidebar-footer-value">
//           {user?.department || "Not assigned"}
//         </p>
//       </div>
//     </aside>
//   );
// }


import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import "../../styles/Sidebar.css";

export default function Sidebar({ isOpen }) {
  const { user } = useAuth();

  let menuItems = [];

  if (user?.role === "ADMIN") {
    // Admin Menu
    menuItems = [
      {
        path: "/admin",
        label: "Dashboard",
        icon: "📊",
      },
      {
        path: "/admin/employees",
        label: "Employees",
        icon: "👥",
      },
      {
        path: "/reports",
        label: "Reports",
        icon: "📈",
      },
      {
    path: "/admin/policy",
    label: "Policy",
    icon: "📘",
},
      {
        path: "/profile",
        label: "Profile",
        icon: "👤",
      },
    ];
  } else {
    // Employee / Manager / Finance Menu
    menuItems = [
      {
        path: "/dashboard",
        label: "Dashboard",
        icon: "📊",
      },
      {
        path: "/expenses",
        label: "My Expenses",
        icon: "💰",
      },
      // {
      //   path: "/expenses/new",
      //   label: "New Expense",
      //   icon: "➕",
      // },
      {
        path: "/receipts/scan",
        label: "New Expense",
        icon: "➕",
      },
      ...(user?.role === "MANAGER" ||
      user?.role === "FINANCE"
        ? [
            {
              path: "/approvals",
              label: "Approvals",
              icon: "✅",
            },
            {
              path: "/reports",
              label: "Reports",
              icon: "📈",
            },
          ]
        : []),
        {
  path: "/policy",
  label: "Expense Policy",
  icon: "📄",
},
      {
        path: "/profile",
        label: "My Profile",
        icon: "👤",
      },
    ];
  }

  return (
    <aside
      className="sidebar"
      style={{ width: isOpen ? "240px" : "0px" }}
    >
      <h3 className="sidebar-title">MENU</h3>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* <div className="sidebar-footer">
        <p className="sidebar-footer-label">Department</p>
        <p className="sidebar-footer-value">
          {user?.department || "Not assigned"}
        </p>
      </div> */}
    </aside>
  );
}