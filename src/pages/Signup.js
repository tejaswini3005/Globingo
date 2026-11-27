// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import PasswordInput from '../components/PasswordInput';
// import '../styles/auth.css';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const Signup = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     language: '',
//   });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [languages, setLanguages] = useState([]);

//   useEffect(() => {
//     const fetchLanguages = async () => {
//       try {
//         const response = await axios.get("https://libretranslate.com/languages");
//         setLanguages(response.data);
//       } catch (error) {
//         console.error("Error fetching languages:", error);
//       }
//     };

//     fetchLanguages();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     if (errors[e.target.name]) {
//       setErrors((prev) => ({ ...prev, [e.target.name]: null }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.username.trim()) {
//       newErrors.username = 'Username is required.';
//     } else if (formData.username.trim().length < 6) {
//       newErrors.username = 'Username must be at least 6 characters.';
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required.';
//     } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email.trim())) {
//       newErrors.email = 'Enter a valid email address.';
//     }

//     if (!formData.password.trim()) {
//       newErrors.password = 'Password is required.';
//     } else if (formData.password.length < 8) {
//       newErrors.password = 'Password must be at least 8 characters.';
//     }

//     if (!formData.confirmPassword.trim()) {
//       newErrors.confirmPassword = 'Confirm password is required.';
//     } else if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match.';
//     }

//     if (!formData.language) {
//       newErrors.language = 'Preferred language is required.';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) {
//       toast.error('Please correct the errors in the form.');
//       return;
//     }

//     setLoading(true);

//     try {
//       const response1 = await axios.get(`http://apilayer.net/api/check`, {
//         params: {
//           access_key: "ee8274c7c5f0ecb937be3696394a6cef",
//           email: formData.email,
//           smtp: 1,
//           format: 1
//         }
//       });

//       const emailData = response1.data;
//       if (!emailData.format_valid || !emailData.smtp_check) {
//         toast.error("Please enter a valid, working email address.");
//         setLoading(false);
//         return;
//       }

//       const response = await axios.post('http://localhost:5002/auth/signup', {
//         username: formData.username,
//         email: formData.email,
//         password: formData.password,
//         language: formData.language,
//       });

//       // ✅ Auto-login using sessionStorage
//       const { user, token } = response.data;
// sessionStorage.setItem('user', JSON.stringify({
//   id: user._id,
//   username: user.username,
//   language: user.language,
// }));
// sessionStorage.setItem('token', token);
// sessionStorage.setItem('userId', user._id); // ✅ Add this line

// toast.success('Account created! Redirecting to dashboard...');
// navigate('/login');

//     } catch (error) {
//       console.error("Signup Error:", error.response?.data || error.message);
//       toast.error(error.response?.data?.message || 'Signup failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-page-container">
//       <ToastContainer position="top-center" />
//       <div className="auth-container">
//         <h2 className="auth-title">Create Account</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="username">Username</label>
//             <input
//               type="text"
//               name="username"
//               id="username"
//               placeholder="Choose a username"
//               value={formData.username}
//               onChange={handleChange}
//               className={`auth-input ${errors.username ? 'input-error' : ''}`}
//               required
//             />
//             {errors.username && <p className="error-text">{errors.username}</p>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="email">Email</label>
//             <input
//               type="email"
//               name="email"
//               id="email"
//               placeholder="Enter your email"
//               value={formData.email}
//               onChange={handleChange}
//               className={`auth-input ${errors.email ? 'input-error' : ''}`}
//               required
//             />
//             {errors.email && <p className="error-text">{errors.email}</p>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="password">Password</label>
//             <PasswordInput
//               id="password"
//               name="password"
//               placeholder="Create a password (min 8 characters)"
//               value={formData.password}
//               onChange={handleChange}
//               hasError={!!errors.password}
//             />
//             {errors.password && <p className="error-text">{errors.password}</p>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="confirmPassword">Confirm Password</label>
//             <PasswordInput
//               id="confirmPassword"
//               name="confirmPassword"
//               placeholder="Re-enter your password"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               hasError={!!errors.confirmPassword}
//             />
//             {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="language">Preferred Language</label>
//             <select
//               id="language"
//               name="language"
//               value={formData.language}
//               onChange={handleChange}
//               className={`auth-input ${errors.language ? 'input-error' : ''}`}
//               required
//             >
//               <option value="">Select Language</option>
//               {languages.map((lang) => (
//                 <option key={lang.code} value={lang.code}>
//                   {lang.name}
//                 </option>
//               ))}
//             </select>
//             {errors.language && <p className="error-text">{errors.language}</p>}
//           </div>

//           <button type="submit" className="auth-button" disabled={loading}>
//             {loading ? 'Creating Account...' : 'Sign Up'}
//           </button>
//         </form>

//         <p className="auth-redirect-text">
//           Already have an account?{' '}
//           <span className="auth-redirect-link" onClick={() => navigate('/login')}>
//             Log In
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Signup;



import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PasswordInput from '../components/PasswordInput';
import '../styles/auth.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    language: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [languages, setLanguages] = useState([]);

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const res = await axios.get('https://libretranslate.com/languages');
        setLanguages(res.data);
      } catch (error) {
        console.error('Error fetching languages:', error);
      }
    };

    fetchLanguages();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required.';
    } else if (formData.username.length < 6) {
      newErrors.username = 'Username must be at least 6 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required.';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.language) {
      newErrors.language = 'Preferred language is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validateForm()) {
    toast.error('Please correct the errors in the form.');
    return;
  }

  setLoading(true);

  try {
    const emailCheck = await axios.get(`http://apilayer.net/api/check`, {
      params: {
        access_key: 'ee8274c7c5f0ecb937be3696394a6cef',
        email: formData.email,
        smtp: 1,
        format: 1,
      },
    });

    if (!emailCheck.data.format_valid || !emailCheck.data.smtp_check) {
      toast.error('Please enter a valid and working email address.');
      setLoading(false);
      return;
    }

    const res = await axios.post('http://localhost:5002/auth/signup', {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      language: formData.language,
    });

    toast.success('Account created! Please login.');
    setTimeout(() => navigate('/login'), 1200);

  } catch (error) {
    console.error('Signup Error:', error.response?.data || error.message);
    toast.error(error.response?.data?.message || 'Signup failed. Please try again.');
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="auth-page-container">
      <ToastContainer position="top-center" />
      <div className="auth-container">
        <h2 className="auth-title">Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              className={`auth-input ${errors.username ? 'input-error' : ''}`}
              required
            />
            {errors.username && <p className="error-text">{errors.username}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className={`auth-input ${errors.email ? 'input-error' : ''}`}
              required
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <PasswordInput
              id="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              hasError={!!errors.password}
            />
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <PasswordInput
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              hasError={!!errors.confirmPassword}
            />
            {errors.confirmPassword && (
              <p className="error-text">{errors.confirmPassword}</p>
            )}
          </div>

          <div className="form-group">
  <label htmlFor="language">Preferred Language</label>
  <select
    id="language"
    name="language"
    value={formData.language}
    onChange={handleChange}
    className={`auth-input ${errors.language ? 'input-error' : ''}`}
    required
  >
    <option value="">Select Language</option>
    {languages.length > 0 ? (
      languages.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.name} ({lang.code})
        </option>
      ))
    ) : (
      <option disabled>Loading languages...</option>
    )}
  </select>
  {errors.language && <p className="error-text">{errors.language}</p>}
</div>


          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="auth-redirect-text">
          Already have an account?{' '}
          <span className="auth-redirect-link" onClick={() => navigate('/login')}>
            Log In
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
