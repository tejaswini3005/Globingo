// src/components/PasswordInput.js
import React, { useState } from 'react';
// Import Eye and EyeOff icons from lucide-react
import { Eye, EyeOff } from 'lucide-react';

const PasswordInput = ({ id, name, placeholder, value, onChange, hasError, 'aria-invalid': ariaInvalid, 'aria-describedby': ariaDescribedby }) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    // CRITICAL FIX: Changed className from "password-input-wrapper" to "password-wrapper"
    // This matches the CSS rule in auth.css that sets 'position: relative;'.
    <div className="password-wrapper">
      <input
        type={showPassword ? 'text' : 'password'}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        // Added 'password-input' class to the input itself, alongside 'auth-input'
        // This allows specific styling for the password input within the wrapper if needed.
        className={`auth-input password-input ${hasError ? 'input-error' : ''}`}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedby}
        required
      />
      <button
        type="button"
        onClick={togglePasswordVisibility}
        className="toggle-password-btn"
        aria-label={showPassword ? 'Hide password' : 'Show password'}
      >
        {/* Using Lucide icons for a more professional and consistent look */}
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  );
};

export default PasswordInput;
