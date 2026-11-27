// import { NavLink } from "react-router-dom";
// import "../styles/sidebar.css";

// const Sidebar = ({ isOpen, toggleSidebar }) => {
//   const menuItems = [
 
//     { name: "Profile", path: "/dashboard/profile" },
//     { name: "Account", path: "/account" },
//     { name: "Languages", path: "/languages" },
//     { name: "Settings", path: "/settings" },
//     { name: "About", path: "/about" },
//     { name: "Logout", path: "/logout" },
//   ];

//   return (
//     <aside className={`sidebar ${isOpen ? "active" : "hidden"}`}>
//       {/* HEADER WITH TOGGLE BUTTON */}
//       <br></br>
//          <br></br>
//             <br></br>   <br></br>
//       <div className="sidebar-header">
//         <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
//           ✖
//         </button>
//       </div>

//       {/* MENU LIST */}
//       <ul className="sidebar-list">
//         {menuItems.map(({ name, path }) => (
//           <li key={name} className="sidebar-item">
//             <NavLink
//               to={path}
//               className={({ isActive }) =>
//                 isActive ? "sidebar-link active-link" : "sidebar-link"
//               }
//               onClick={() => {
//                 if (window.innerWidth < 768) toggleSidebar();
//               }}
//             >
//               {name}
//             </NavLink>
//           </li>
//         ))}
//       </ul>
//     </aside>
//   );
// };

// export default Sidebar;
