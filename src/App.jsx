import { Suspense, use, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import TaskInput from './TaskInput'
import TaskList from './TaskList'
import Footer from './Footer'
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import About from './Components/About'
import Home from './Components/Home'
import Dashboard from './Components/Dashboard'
import Profile from './Components/Profile'
import Login from './Components/Login'
import ProtectedRoute from './Components/ProtectedRoute'

function App() {

  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedInStatus = localStorage.getItem("isLoggedIn");
    setIsLoggedIn(loggedInStatus === "true");
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return(
    <Suspense fallback={<div>Loading...</div>}>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        <Route path="/dashboard" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Dashboard />
            <button onClick={handleLogout}>Logout</button>
          </ProtectedRoute>
        }/>
       </Routes>
    </Suspense>
  );
}

export default App;
