import React from "react";
import "./Login.css";

const Login = () => {
  return (
    <div className="container">
      
    
      <div className="left-panel">
        <div className="logo"></div>

        <h1>Login to Your Account</h1>
        <p className="social-text">Login using social networks</p>

        <div className="social-icons">
          <button className="social-btn">f</button>
          <button className="social-btn">G+</button>
          <button className="social-btn">in</button>
        </div>

        <div className="divider">
          <span>OR</span>
        </div>

        <input type="email" placeholder="Email" className="input-field" />
        <input type="password" placeholder="Password" className="input-field" />

        <button className="signin-btn">Sign In</button>
      </div>

    
      <div className="right-panel">
        <h1>New Here?</h1>
        <p>
          Sign up and discover a great 
          amount of new opportunities!
        </p>
        <button className="signup-btn">Sign Up</button>
      </div>

    </div>
  );
};

export default Login;