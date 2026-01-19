import { useState } from "react";
import { Link } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import "./auth.css";
import axios from "axios";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert("Request started");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/signup",
        formData
      );

      alert("Signup success");
      console.log(response.data);
      window.location.href = "/login";
    } catch (error) {
      alert("Signup failed - check console");
      console.error("AXIOS ERROR:", error);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decodedToken = JSON.parse(atob(credentialResponse.credential.split('.')[1]));
      
      const res = await axios.post(
        "http://localhost:8080/api/auth/google-login",
        {
          name: decodedToken.name,
          email: decodedToken.email,
          idToken: credentialResponse.credential
        }
      );

      localStorage.setItem("token", res.data.token);
      alert("Google signup successful");
      window.location.href = "/dashboard";
    } catch (error) {
      alert("Google signup failed");
      console.error(error);
    }
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="auth-container">
      <div className="auth-left">
        <h1>Expense Tracker</h1>
        <p>
          Track your income and expenses, analyze your cash flow,
          and stay in control of your money like a pro.
        </p>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Create Account</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            onChange={handleChange}
          />

          <button type="submit">Sign Up</button>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="google-login-button">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => console.log('Signup Failed')}
            />
          </div>

          <p className="switch-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
    </GoogleOAuthProvider>
  );
}

export default Signup;
