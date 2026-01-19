import { useState } from "react";
import { Link } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import "./auth.css";
import axios from "axios";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function Login() {
  const [formData, setFormData] = useState({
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

    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/login",
        formData
      );

      localStorage.setItem("token", res.data.token);
      alert("Login successful");
      window.location.href = "/dashboard";
    } catch (error) {
      alert("Invalid credentials");
      console.error(error);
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
      alert("Google login successful");
      window.location.href = "/dashboard";
    } catch (error) {
      alert("Google login failed");
      console.error(error);
    }
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="auth-container">
      <div className="auth-left">
        <h1>Expense Tracker</h1>
        <p>
          Welcome back. Login to manage your expenses and
          keep your finances under control.
        </p>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2>Welcome Back</h2>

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

          <button type="submit">Login</button>
            <div className="divider">
              <span>OR</span>
            </div>

            <div className="google-login-button">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => console.log('Login Failed')}
              />
            </div>
          <p className="switch-text">
            Don’t have an account? <Link to="/signup">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
    </GoogleOAuthProvider>
  );
}

export default Login;
