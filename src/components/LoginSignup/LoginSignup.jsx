'use client';

import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "../NavigationAdapter";
import "./LoginSignup.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faUser, faEnvelope, faLock, faKey, faRedo } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-hot-toast";

const LoginPopUp = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState("Login"); // "Login" | "SignUp" | "VerifySignupOtp" | "VerifySecurityOtp"
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    gradYear: "",
    company: "",
  });

  // Cooldown timer for OTP resend
  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  // Disable background scrolling when modal is open
  useEffect(() => {
    document.body.classList.add("no-scroll");
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    setLoading(true);

    if (currState === "SignUp") {
      try {
        const response = await axios.post(`${url}/api/user/send-signup-otp`, data);
        if (response.data.success) {
          toast.success(response.data.message || "OTP sent to your email!");
          setCurrState("VerifySignupOtp");
          setCooldown(60);
        } else {
          toast.error(response.data.message || "Failed to send OTP.");
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to send OTP.");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (currState === "Login") {
      try {
        const response = await axios.post(`${url}/api/user/login`, {
          email: data.email,
          password: data.password
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("role", response.data.role);
          setShowLogin(false);
          toast.success("Logged in successfully!");
          
          if (response.data.role === "student") {
            navigate("/student/dashboard");
          } else if (response.data.role === "alumni") {
            navigate("/alumni/dashboard");
          } else {
            window.location.reload();
          }
        } else if (response.data.requireOtp) {
          toast.error(response.data.message);
          setCurrState("VerifySecurityOtp");
          setCooldown(60);
        } else {
          toast.error(response.data.message || "Login failed.");
        }
      } catch (error) {
        if (error.response?.data?.requireOtp) {
          toast.error(error.response.data.message);
          setCurrState("VerifySecurityOtp");
          setCooldown(60);
        } else {
          toast.error(error.response?.data?.message || "Login failed.");
        }
      } finally {
        setLoading(false);
      }
    }
  };

  const onVerifySignupOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.trim().length < 6) {
      toast.error("Please enter 6-digit OTP.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${url}/api/user/verify-signup-otp`, {
        email: data.email,
        otp: otp.trim()
      });
      if (res.data.success) {
        setToken(res.data.token);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        setShowLogin(false);
        toast.success("Account successfully verified!");
        if (res.data.role === "student") navigate("/student/dashboard");
        else if (res.data.role === "alumni") navigate("/alumni/dashboard");
        else window.location.reload();
      } else {
        toast.error(res.data.message || "Invalid OTP.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const onVerifySecurityOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.trim().length < 6) {
      toast.error("Please enter 6-digit OTP.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${url}/api/user/login`, {
        email: data.email,
        password: data.password,
        otp: otp.trim()
      });
      if (res.data.success) {
        setToken(res.data.token);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        setShowLogin(false);
        toast.success("Identity verified! Welcome back.");
        if (res.data.role === "student") navigate("/student/dashboard");
        else if (res.data.role === "alumni") navigate("/alumni/dashboard");
        else window.location.reload();
      } else {
        toast.error(res.data.message || "Invalid OTP.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Security verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const onResendOtp = async () => {
    if (cooldown > 0) return;
    setLoading(true);
    const purpose = currState === "VerifySignupOtp" ? "signup" : "login_security";
    try {
      const res = await axios.post(`${url}/api/user/resend-otp`, {
        email: data.email,
        purpose
      });
      if (res.data.success) {
        toast.success("New OTP sent to your email!");
        setCooldown(60);
      } else {
        toast.error(res.data.message || "Failed to resend OTP.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  const isOtpState = currState === "VerifySignupOtp" || currState === "VerifySecurityOtp";

  return (
    <div className="login-popup">
      <div className="login-popup-container">
        <div className="login-popup-title">
          <h2>
            {currState === "VerifySignupOtp"
              ? "Verify Email"
              : currState === "VerifySecurityOtp"
              ? "Security OTP"
              : currState}
          </h2>
          <FontAwesomeIcon
            icon={faTimes}
            className="close-icon"
            onClick={() => setShowLogin(false)}
            aria-label="Close"
          />
        </div>

        {isOtpState ? (
          <form onSubmit={currState === "VerifySignupOtp" ? onVerifySignupOtp : onVerifySecurityOtp} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ fontSize: '13.5px', color: '#64748b', margin: 0 }}>
              Enter the 6-digit code sent to <strong>{data.email}</strong>
            </p>
            <div className="input-with-icon">
              <FontAwesomeIcon icon={faKey} className="input-icon" />
              <input
                type="text"
                placeholder="6-digit OTP"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                autoFocus
                required
                style={{ letterSpacing: '4px', fontWeight: 'bold' }}
              />
            </div>
            <button type="submit" disabled={loading || otp.length < 6}>
              {loading ? "Verifying..." : "Verify & Continue"}
            </button>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <button
                type="button"
                onClick={onResendOtp}
                disabled={cooldown > 0 || loading}
                style={{ background: 'none', border: 'none', color: '#2563eb', cursor: cooldown > 0 ? 'default' : 'pointer', fontWeight: 600 }}
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCurrState(currState === "VerifySignupOtp" ? "SignUp" : "Login");
                  setOtp("");
                }}
                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
              >
                Back
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={onLogin}>
            <div className="login-popup-input">
              {currState === "SignUp" && (
                <>
                  <div className="input-with-icon">
                    <FontAwesomeIcon icon={faUser} className="input-icon" aria-label="Name" />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Full Name"
                      value={data.name}
                      onChange={onChangeHandler}
                      required
                    />
                  </div>

                  <div className="input-with-icon">
                    <select
                      id="role"
                      name="role"
                      value={data.role}
                      onChange={onChangeHandler}
                      required
                      className="professional-select"
                    >
                      <option value="student">I am a Student</option>
                      <option value="alumni">I am an Alumnus/Alumna</option>
                    </select>
                  </div>

                  {data.role === "alumni" && (
                    <div className="animate-fade-in flex flex-col gap-4">
                      <div className="input-with-icon">
                        <input
                          name="gradYear"
                          type="number"
                          placeholder="Graduation Year (e.g. 2022)"
                          value={data.gradYear}
                          onChange={onChangeHandler}
                          required
                        />
                      </div>
                      <div className="input-with-icon">
                        <input
                          name="company"
                          type="text"
                          placeholder="Current Company / Organization"
                          value={data.company}
                          onChange={onChangeHandler}
                          required
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

              <div className="input-with-icon">
                <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={data.email}
                  onChange={onChangeHandler}
                  required
                />
              </div>

              <div className="input-with-icon">
                <FontAwesomeIcon icon={faLock} className="input-icon" />
                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  value={data.password}
                  onChange={onChangeHandler}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Please wait..." : (currState === "SignUp" ? "Send Verification OTP" : "Login")}
            </button>

            <div className="login-popup-condition">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                By continuing, I agree to the terms of use & privacy policy.
              </label>
            </div>

            {currState === "Login" ? (
              <p>
                Create a new account?{" "}
                <span onClick={() => setCurrState("SignUp")}>Click here</span>
              </p>
            ) : (
              <p>
                Already have an account?{" "}
                <span onClick={() => setCurrState("Login")}>Login here</span>
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginPopUp;
