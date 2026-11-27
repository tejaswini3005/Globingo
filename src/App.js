// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import About from './pages/About';
// import Login from './pages/Login';
// import Signup from './pages/Signup';
// import Dashboard from './pages/Dashboard';
// // At the top of Login.jsx or App.js
// // adjust path based on your file structure

// import Profile from './pages/Profile';
// import Account from './pages/Account';
// import Languages from './pages/Languages';
// import Settings from './pages/Settings';
// import Logout from './pages/Logout';
// //import JoinChatPage from './pages/JoinChatPage';
// import ChatRoom from './pages/ChatRoom';
// import UserStats from './pages/UserStats';
// //import About1 from './pages/About1';
// import './styles.css';  // Your custom styles


// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-background text-foreground">
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/account" element={<Account />} />
//           <Route path="/languages" element={<Languages />} />
//           {/*<Route path="/about" element={<About1/>} />*/}
//           <Route path="/chatroom" element={<ChatRoom />} />
//           <Route path="/settings" element={<Settings />} />
//           <Route path="/logout" element={<Logout />} />
//           {/* <Route path="/join-chat" element={<JoinChatPage />} />*/}

//           <Route path="/userstats" element={<UserStats />} />


//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Account from './pages/Account';
import Languages from './pages/Languages';
import Settings from './pages/Settings';
import Logout from './pages/Logout';
import ChatRoom from './pages/ChatRoom';
import UserStats from './pages/UserStats';

import './styles.css';
import { SocketProvider } from './context/SocketContext';

// ✅ Conditional Navbar component (hidden on login/signup)
const ConditionalNavbar = React.memo(() => {
  const { pathname } = useLocation();
  const hideOnRoutes = ['/login', '/signup'];
  return hideOnRoutes.includes(pathname) ? null : <Navbar />;
});

// ✅ ProtectedRoute wrapper to restrict access
const ProtectedRoute = ({ children }) => {
  const user = sessionStorage.getItem('user');
  return user ? children : <Navigate to="/login" replace />;
};

// ✅ AppRoutes component encapsulating all routing logic
const AppRoutes = () => (
  <Routes>
    {/* Public Routes */}
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />

    {/* Protected Routes */}
    <Route
      path="/dashboard"
      element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
    />
    <Route
      path="/profile"
      element={<ProtectedRoute><Profile /></ProtectedRoute>}
    />
    <Route
      path="/account"
      element={<ProtectedRoute><Account /></ProtectedRoute>}
    />
    <Route
      path="/languages"
      element={<ProtectedRoute><Languages /></ProtectedRoute>}
    />
    <Route
      path="/chatroom"
      element={<ProtectedRoute><ChatRoom /></ProtectedRoute>}
    />
    <Route
      path="/settings"
      element={<ProtectedRoute><Settings /></ProtectedRoute>}
    />
    <Route
      path="/logout"
      element={<ProtectedRoute><Logout /></ProtectedRoute>}
    />
    <Route
      path="/userstats"
      element={<ProtectedRoute><UserStats /></ProtectedRoute>}
    />
  </Routes>
);

// ✅ Main App component
const App = () => {
  return (
    <SocketProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground">
          <ConditionalNavbar />
          <AppRoutes />
        </div>
      </Router>
    </SocketProvider>
  );
};

export default App;
