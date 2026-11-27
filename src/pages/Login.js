// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import PasswordInput from '../components/PasswordInput';
// import '../styles/auth.css';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const Login = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({ email: '', password: '' });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.email || !formData.password) {
//       toast.error('Please enter both email and password.');
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await axios.post('http://localhost:5002/auth/login', formData, {
//         withCredentials: true,
//       });

//       const { user, token } = response.data;

//       // ✅ Store only necessary user info
//       sessionStorage.setItem('user', JSON.stringify({
//         id: user._id, // Ensures consistent usage as userId
//         username: user.username,
//         language: user.language,
//       }));

//       sessionStorage.setItem('token', token);

//       toast.success('Login successful! Redirecting...');
//       setTimeout(() => navigate('/dashboard'), 1200);
//     } catch (error) {
//       console.error('Login Error:', error.response?.data || error.message);
//       toast.error(error.response?.data?.message || 'Login failed. Invalid credentials.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-page-container">
//       <ToastContainer position="top-center" />
//       <div className="auth-container">
//         <h2 className="auth-title">Login to Your Account</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="email">Email</label>
//             <input
//               type="email"
//               name="email"
//               id="email"
//               placeholder="Enter your email"
//               value={formData.email}
//               onChange={handleChange}
//               className="auth-input"
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="password">Password</label>
//             <PasswordInput
//               id="password"
//               name="password"
//               placeholder="Enter your password"
//               value={formData.password}
//               onChange={handleChange}
//             />
//           </div>

//           <button type="submit" className="auth-button" disabled={loading}>
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>

//         <p className="auth-redirect-text">
//           Don&apos;t have an account?{' '}
//           <span className="auth-redirect-link" onClick={() => navigate('/signup')}>
//             Sign Up
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;



import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import PasswordInput from '../components/PasswordInput';
import '../styles/auth.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5002/auth/login', formData, {
        withCredentials: true,
      });

      const { user, token } = response.data;

      // ✅ Save minimal but complete user info
      const userData = {
        id: user._id,  // consistent naming
        _id: user._id, // for backward compatibility if needed
        username: user.username,
        email: user.email,
        language: user.language
      };

      sessionStorage.setItem('user', JSON.stringify(userData));
      sessionStorage.setItem('token', token);

      toast.success('Login successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1200);
    } catch (error) {
      console.error('Login Error:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Login failed. Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-container">
      <ToastContainer position="top-center" />
      <div className="auth-container">
        <h2 className="auth-title">Login to Your Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="auth-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <PasswordInput
              id="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-redirect-text">
          Don&apos;t have an account?{' '}
          <span className="auth-redirect-link" onClick={() => navigate('/signup')}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
