// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Layout from "../layouts/Layout";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";
// import {
//   User,
//   Mail,
//   Languages,
//   CalendarDays,
//   Clock,
//   Save,
//   Edit,
//   XCircle,
//   Loader2
// } from "lucide-react";
// import "../styles/profile.css";

// const Profile = () => {
//   const navigate = useNavigate();

//   const [userData, setUserData] = useState({
//     id: "",
//     _id: "",
//     username: "",
//     email: "",
//     language: "",
//     joinDate: "",
//     lastLogin: ""
//   });

//   const [originalData, setOriginalData] = useState({});
//   const [editMode, setEditMode] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const fetchUserProfile = async (userId) => {
//     try {
//       const res = await axios.get(`http://localhost:5002/auth/profile/${userId}`);
//       const user = res.data;
//       const formattedUser = {
//         id: user._id,
//         _id: user._id,
//         username: user.username,
//         email: user.email,
//         language: user.language,
//         joinDate: new Date(user.createdAt).toISOString().split("T")[0],
//         lastLogin: user.lastLogin
//           ? new Date(user.lastLogin).toISOString().split("T")[0]
//           : "N/A"
//       };
//       setUserData(formattedUser);
//       setOriginalData(formattedUser);
//       sessionStorage.setItem("user", JSON.stringify(formattedUser));
//     } catch (error) {
//       toast.error("Failed to load profile. Please login again.");
//       sessionStorage.clear();
//       navigate("/login");
//     }
//   };

//   useEffect(() => {
//     const stored = JSON.parse(sessionStorage.getItem("user"));
//     if (!stored || !stored.id) {
//       toast.error("Please login to access your profile.");
//       navigate("/login");
//       return;
//     }
//     fetchUserProfile(stored.id);
//   }, [navigate]);

//   const validate = () => {
//     const errs = {};
//     if (!userData.username.trim()) errs.username = "Username cannot be empty.";
//     if (!userData.language) errs.language = "Please select a language.";
//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setUserData((prev) => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: null }));
//     }
//   };

//   const handleSave = async () => {
//     if (!validate()) {
//       toast.error("Please fix validation errors.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await axios.put(
//         `http://localhost:5002/auth/profile/${userData._id}`,
//         {
//           username: userData.username,
//           language: userData.language
//         }
//       );

//       const updated = {
//         ...userData,
//         username: res.data.user.username,
//         language: res.data.user.language
//       };

//       setUserData(updated);
//       setOriginalData(updated);
//       sessionStorage.setItem("user", JSON.stringify(updated));
//       toast.success("Profile updated successfully!");
//       setEditMode(false);
//     } catch (err) {
//       toast.error("Error updating profile. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancel = () => {
//     setUserData(originalData);
//     setErrors({});
//     setEditMode(false);
//     toast.info("Changes reverted.");
//   };

//   return (
//     <Layout>
//       <ToastContainer position="top-center" />
//       <div className="page-container">
//         <div className="profile-card">
//           <h1 className="page-title">Your Profile</h1>
//           <p>View and update your personal information here.</p>

//           <section className="profile-info">
//             <div className="profile-form">

//               {/* Username */}
//               <div className="form-group">
//                 <label htmlFor="username">
//                   <User size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                   Username:
//                   {errors.username && (
//                     <span className="error-msg"> - {errors.username}</span>
//                   )}
//                 </label>
//                 <input
//                   type="text"
//                   id="username"
//                   name="username"
//                   value={userData.username}
//                   onChange={handleChange}
//                   disabled={!editMode}
//                   className={`${editMode ? "editable" : "readonly"} ${
//                     errors.username ? "input-error" : ""
//                   }`}
//                   placeholder="Enter your username"
//                 />
//               </div>

//               {/* Email */}
//               <div className="form-group">
//                 <label htmlFor="email">
//                   <Mail size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                   Email Address:
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   name="email"
//                   value={userData.email}
//                   disabled
//                   className="readonly"
//                   placeholder="Your email"
//                 />
//               </div>

//               {/* Language */}
//               <div className="form-group">
//                 <label htmlFor="language">
//                   <Languages size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                   Preferred Language:
//                   {errors.language && (
//                     <span className="error-msg"> - {errors.language}</span>
//                   )}
//                 </label>
//                 <select
//                   id="language"
//                   name="language"
//                   value={userData.language}
//                   onChange={handleChange}
//                   disabled={!editMode}
//                   className={`${editMode ? "editable" : "readonly"} ${
//                     errors.language ? "input-error" : ""
//                   }`}
//                 >
//                   <option value="">Select a language</option>
//                   <option value="English">English</option>
//                   <option value="Hindi">Hindi</option>
//                   <option value="Spanish">Spanish</option>
//                   <option value="French">French</option>
//                   <option value="Chinese">Chinese</option>
//                 </select>
//               </div>

//               {/* Join Date */}
//               <div className="form-group">
//                 <label>
//                   <CalendarDays size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                   Join Date:
//                 </label>
//                 <input
//                   type="text"
//                   value={userData.joinDate}
//                   disabled
//                   className="readonly"
//                   placeholder="Account creation date"
//                 />
//               </div>

//               {/* Last Login */}
//               <div className="form-group">
//                 <label>
//                   <Clock size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                   Last Login:
//                 </label>
//                 <input
//                   type="text"
//                   value={userData.lastLogin}
//                   disabled
//                   className="readonly"
//                   placeholder="Last login date"
//                 />
//               </div>
//             </div>

//             {/* Action buttons */}
//             <div className="profile-actions">
//               {editMode ? (
//                 <>
//                   <button
//                     onClick={handleSave}
//                     className="btn btn-primary fade-in"
//                     disabled={loading}
//                   >
//                     {loading ? (
//                       <>
//                         <Loader2 size={20} className="animate-spin" style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                         Saving...
//                       </>
//                     ) : (
//                       <>
//                         <Save size={20} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                         Save
//                       </>
//                     )}
//                   </button>
//                   <button
//                     onClick={handleCancel}
//                     className="btn btn-secondary fade-in"
//                     disabled={loading}
//                   >
//                     <XCircle size={20} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                     Cancel
//                   </button>
//                 </>
//               ) : (
//                 <button
//                   onClick={() => setEditMode(true)}
//                   className="btn btn-primary fade-in"
//                 >
//                   <Edit size={20} style={{ verticalAlign: "middle", marginRight: "8px" }} />
//                   Edit Profile
//                 </button>
//               )}
//             </div>
//           </section>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Profile;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../layouts/Layout";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import {
  User,
  Mail,
  Languages,
  CalendarDays,
  Clock,
  Save,
  Edit,
  XCircle,
  Loader2
} from "lucide-react";
import "../styles/profile.css";

const Profile = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    id: "",
    _id: "",
    username: "",
    email: "",
    language: "",
    joinDate: "",
    lastLogin: ""
  });

  const [originalData, setOriginalData] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [languages, setLanguages] = useState([]); // ✅ NEW

  const fetchUserProfile = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:5002/auth/profile/${userId}`);
      const user = res.data;
      const formattedUser = {
        id: user._id,
        _id: user._id,
        username: user.username,
        email: user.email,
        language: user.language,
        joinDate: new Date(user.createdAt).toISOString().split("T")[0],
        lastLogin: user.lastLogin
          ? new Date(user.lastLogin).toISOString().split("T")[0]
          : "N/A"
      };
      setUserData(formattedUser);
      setOriginalData(formattedUser);
      sessionStorage.setItem("user", JSON.stringify(formattedUser));
    } catch (error) {
      toast.error("Failed to load profile. Please login again.");
      sessionStorage.clear();
      navigate("/login");
    }
  };

  useEffect(() => {
    const stored = JSON.parse(sessionStorage.getItem("user"));
    if (!stored || !stored.id) {
      toast.error("Please login to access your profile.");
      navigate("/login");
      return;
    }
    fetchUserProfile(stored.id);

    // ✅ Fetch Languages from LibreTranslate
    const fetchLanguages = async () => {
      try {
        const res = await axios.get("https://libretranslate.com/languages");
        setLanguages(res.data);
      } catch (err) {
        console.error("Language fetch failed:", err);
        toast.error("Failed to load language options.");
      }
    };
    fetchLanguages();
  }, [navigate]);

  const validate = () => {
    const errs = {};
    if (!userData.username.trim()) errs.username = "Username cannot be empty.";
    if (!userData.language) errs.language = "Please select a language.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSave = async () => {
    if (!validate()) {
      toast.error("Please fix validation errors.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.put(
        `http://localhost:5002/auth/profile/${userData._id}`,
        {
          username: userData.username,
          language: userData.language
        }
      );

      const updated = {
        ...userData,
        username: res.data.user.username,
        language: res.data.user.language
      };

      setUserData(updated);
      setOriginalData(updated);
      sessionStorage.setItem("user", JSON.stringify(updated));
      toast.success("Profile updated successfully!");
      setEditMode(false);
    } catch (err) {
      toast.error("Error updating profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setUserData(originalData);
    setErrors({});
    setEditMode(false);
    toast.info("Changes reverted.");
  };

  return (
    <Layout>
      <ToastContainer position="top-center" />
      <div className="page-container">
        <div className="profile-card">
          <h1 className="page-title">Your Profile</h1>
          <p>View and update your personal information here.</p>

          <section className="profile-info">
            <div className="profile-form">

              {/* Username */}
              <div className="form-group">
                <label htmlFor="username">
                  <User size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Username:
                  {errors.username && (
                    <span className="error-msg"> - {errors.username}</span>
                  )}
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={userData.username}
                  onChange={handleChange}
                  disabled={!editMode}
                  className={`${editMode ? "editable" : "readonly"} ${
                    errors.username ? "input-error" : ""
                  }`}
                  placeholder="Enter your username"
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">
                  <Mail size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Email Address:
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={userData.email}
                  disabled
                  className="readonly"
                  placeholder="Your email"
                />
              </div>

              {/* Language */}
              <div className="form-group">
                <label htmlFor="language">
                  <Languages size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Preferred Language:
                  {errors.language && (
                    <span className="error-msg"> - {errors.language}</span>
                  )}
                </label>
                <select
                  id="language"
                  name="language"
                  value={userData.language}
                  onChange={handleChange}
                  disabled={!editMode}
                  className={`${editMode ? "editable" : "readonly"} ${
                    errors.language ? "input-error" : ""
                  }`}
                >
                  <option value="">Select a language</option>
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Join Date */}
              <div className="form-group">
                <label>
                  <CalendarDays size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Join Date:
                </label>
                <input
                  type="text"
                  value={userData.joinDate}
                  disabled
                  className="readonly"
                  placeholder="Account creation date"
                />
              </div>

              {/* Last Login */}
              <div className="form-group">
                <label>
                  <Clock size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Last Login:
                </label>
                <input
                  type="text"
                  value={userData.lastLogin}
                  disabled
                  className="readonly"
                  placeholder="Last login date"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="profile-actions">
              {editMode ? (
                <>
                  <button
                    onClick={handleSave}
                    className="btn btn-primary fade-in"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 size={20} className="animate-spin" style={{ verticalAlign: "middle", marginRight: "8px" }} />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={20} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                        Save
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="btn btn-secondary fade-in"
                    disabled={loading}
                  >
                    <XCircle size={20} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setEditMode(true)}
                  className="btn btn-primary fade-in"
                >
                  <Edit size={20} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Edit Profile
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
