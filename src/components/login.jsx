import React, { useState } from "react";
import "./login.css";
import LoginImage from "../assets/loginImage.png"
import { useNavigate } from "react-router-dom";


export default function Login() {
    const [form, setForm] = useState({ username: "", password: "", keepSigned: false });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate(); 

    const onChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
    };

       const validate = () => {
        const newErrors = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.username)) {
            newErrors.username = "Please enter a valid email address.";
        }

        const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
        if (!passwordRegex.test(form.password)) {
            newErrors.password =
                "Min 8 chars, with 1 uppercase, 1 number, and 1 symbol.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const onSubmit = (e) => {
      e.preventDefault();
      if (validate()) {
        navigate("/home");
      }
    };

    return (
        <div className="login-outer">
            <div className="login-card">
                {/* LEFT: form column */}
                <div className="form-col">
                    <h1 className="login-heading">Sign In</h1>

                    <div className="subtext">
                        <span>New user? </span>
                        <a className="create-link" href="#create">Create an account</a>
                    </div>

                    <form onSubmit={onSubmit} aria-label="Sign in form">
                        <div>
                            <label htmlFor="username" className="sr-only">Username or email</label>
                            <input
                                id="username"
                                name="username"
                                className="custom-input"
                                placeholder="Username or email"
                                value={form.username}
                                onChange={onChange}
                                aria-label="Username or email"
                                required
                            />
                            {errors.username && <p className="error-text">{errors.username}</p>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="password" className="sr-only">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                className="custom-input"
                                placeholder="Password"
                                value={form.password}
                                onChange={onChange}
                                aria-label="Password"
                                required
                                minLength={8}
                                style={{ marginTop: 16 }}
                            />
                            {errors.password && <span className="error-text position-absolute">{errors.password}</span>} 
                        </div>
                        <div className={`keep-signed ${errors.password ? "keep-signed-margin" : ""}`}>
                            <input
                                id="keepSigned"
                                name="keepSigned"
                                type="checkbox"
                                className="custom-checkbox"
                                checked={form.keepSigned}
                                onChange={onChange}
                                aria-checked={form.keepSigned}
                            />
                            <label htmlFor="keepSigned" style={{ fontSize: 16 }}>Keep me signed in</label>
                        </div>

                        <div className="mt-3 mb-3">
                            <button
                                type="submit"
                                className="btn-signin"
                                aria-label="Sign in"
                            >
                                Sign In
                            </button>
                        </div>
                    </form>

                    <div className="divider">
                        <span>Or Sign In With</span>
                    </div>

                    <div className="socials-wrapper" role="list" aria-label="Social sign in">
                        <button className="socials-btn" aria-label="Sign in with Google">G</button>
                        <button className="socials-btn" aria-label="Sign in with Facebook">f</button>
                        <button className="socials-btn" aria-label="Sign in with LinkedIn">in</button>
                        <button className="socials-btn" aria-label="Sign in with Twitter">t</button>
                    </div>
                </div>

                {/* RIGHT: art column */}
                <div className="art-col" aria-hidden="true">
                    {/* Inline SVG placeholder matching the screenshot composition (walking figure + key). */}
                   <img src={LoginImage}  className="art-img"/>
                </div>
            </div>
        </div>
    );
}
