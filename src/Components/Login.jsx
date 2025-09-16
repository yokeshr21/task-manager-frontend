// src/components/Login.js
import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion"; // For animations
import "./Login.css";

export default function Login({onLogin}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/Taskmanager/auth/login", {
        username,
        password,
      });

      console.log("response::::",response)

      // Store token in localStorages
      localStorage.setItem("token", response.data.token);

      if (onLogin) onLogin();
    } catch (err) {
      setError("❌ Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="login-card">
        <h2>Task Manager Login</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            
             <button
                 type="button"
                 className="eye-btn"
                 onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
             </button>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="login-btn"
          >
            Login
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}




// import { useNavigate } from "react-router-dom";

// function Login({onLoginClick}){
//     const navigate = useNavigate();

//     const handleLoginClick = () => {
//         onLoginClick();
//         navigate("/dashboard");
//     };

//     return (
//         <div>
//             <h2>Login Page</h2>
//             <button onClick={handleLoginClick}>Login</button>
//         </div>
//     );
// }

// export default Login;