'use client';

/* eslint-disable no-unused-vars */
import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "../../components/NavigationAdapter";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser, faEnvelope, faLock, faArrowLeft,
  faUserGraduate, faEye, faEyeSlash,
  faGraduationCap, faBriefcase, faStar, faShieldAlt,
  faKey, faRedo, faCheckCircle, faExclamationTriangle
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-hot-toast";

/* ── Input field with icon + focus state ─────────────────── */
const InputField = ({ icon, type, name, placeholder, value, onChange, right }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        backgroundColor: focused ? '#ffffff' : '#f8fafc',
        border: `1.5px solid ${focused ? '#2563eb' : '#e2e8f0'}`,
        borderRadius: '16px',
        padding: '0 18px',
        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: focused ? '0 0 0 4px rgba(37, 99, 235, 0.12)' : 'none',
      }}
    >
      <FontAwesomeIcon
        icon={icon}
        style={{ color: focused ? '#2563eb' : '#94a3b8', fontSize: '15px', flexShrink: 0, transition: 'color 0.2s' }}
      />
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          flex: 1,
          border: 'none',
          outline: 'none',
          background: 'transparent',
          padding: '15px 0',
          fontSize: '14.5px',
          color: '#0f172a',
          fontWeight: 550,
        }}
      />
      {right}
    </div>
  );
};

/* ── Bullet Row ─────────────────────────────────────────── */
const PanelBullet = ({ icon, text }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
    <div
      style={{
        width: '36px',
        height: '36px',
        borderRadius: '12px',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        border: '1px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      <FontAwesomeIcon icon={icon} style={{ fontSize: '14px', color: '#ffffff' }} />
    </div>
    <span style={{ fontSize: '14.5px', color: 'rgba(255, 255, 255, 0.92)', fontWeight: 550 }}>
      {text}
    </span>
  </div>
);

/* ── Student Login View ──────────────────────────────────── */
const StudentLogin = () => {
  const { url, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const role = localStorage.getItem('role');
      if (token && role === 'student') {
        navigate('/student/dashboard');
      }
    }
  }, [navigate]);

  const [currState, setCurrState] = useState("Login"); // "Login" | "SignUp" | "VerifySignupOtp" | "VerifySecurityOtp"
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const [data, setData] = useState({ name: "", email: "", password: "", role: "student" });

  // Cooldown countdown timer for OTP resend
  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  // Submit handler for Signup/Login
  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (currState === "SignUp") {
      try {
        const res = await axios.post(`${url}/api/user/send-signup-otp`, data);
        if (res.data.success) {
          toast.success(res.data.message || "OTP sent to your email!");
          setCurrState("VerifySignupOtp");
          setCooldown(60);
        } else {
          toast.error(res.data.message || "Failed to send OTP.");
        }
      } catch (err) {
        toast.error(err.response?.data?.message || "An error occurred while sending OTP.");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (currState === "Login") {
      try {
        const res = await axios.post(`${url}/api/user/login`, {
          email: data.email,
          password: data.password
        });

        if (res.data.success) {
          if (res.data.role !== "student") {
            toast.error("Error: Incorrect role type.");
            setLoading(false);
            return;
          }
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
          localStorage.setItem("role", res.data.role);
          toast.success("Welcome back!");
          navigate("/student/dashboard");
        } else if (res.data.requireOtp) {
          toast.error(res.data.message);
          setCurrState("VerifySecurityOtp");
          setCooldown(60);
        } else {
          toast.error(res.data.message || "Login failed.");
        }
      } catch (err) {
        if (err.response?.data?.requireOtp) {
          toast.error(err.response.data.message);
          setCurrState("VerifySecurityOtp");
          setCooldown(60);
        } else {
          toast.error(err.response?.data?.message || "An error occurred during login.");
        }
      } finally {
        setLoading(false);
      }
    }
  };

  // Verify Signup OTP
  const onVerifySignupOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.trim().length < 6) {
      toast.error("Please enter the complete 6-digit OTP.");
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
        toast.success(res.data.message || "Account verified successfully!");
        navigate("/student/dashboard");
      } else {
        toast.error(res.data.message || "Invalid OTP.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  // Verify Security Login OTP (> 5 failed attempts)
  const onVerifySecurityOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.trim().length < 6) {
      toast.error("Please enter the complete 6-digit OTP.");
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
        if (res.data.role !== "student") {
          toast.error("Error: Incorrect role type.");
          setLoading(false);
          return;
        }
        setToken(res.data.token);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        toast.success("Security verification passed! Welcome back.");
        navigate("/student/dashboard");
      } else {
        toast.error(res.data.message || "Security OTP verification failed.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Security verification failed.");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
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
        toast.success(res.data.message || "A new OTP has been sent!");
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
    <div style={{ minHeight: '100vh', backgroundColor: '#faf7f2', display: 'flex', flexDirection: 'column' }}>
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 20px',
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: 'radial-gradient(ellipse at 30% 20%, rgba(245, 158, 11, 0.1) 0%, rgba(250, 247, 242, 1) 70%)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            display: 'flex',
            width: '100%',
            maxWidth: '1020px',
            minHeight: '580px',
            borderRadius: '28px',
            overflow: 'hidden',
            boxShadow: '0 25px 60px -15px rgba(37, 99, 235, 0.15)',
            border: '1px solid rgba(226, 232, 240, 0.8)',
            zIndex: 1,
          }}
        >
          {/* Left Decorative Brand Panel */}
          <div
            style={{
              flex: '0 0 44%',
              background: 'linear-gradient(145deg, #1d4ed8 0%, #3b82f6 50%, #4f46e5 100%)',
              padding: '44px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />

            <button
              onClick={() => {
                if (isOtpState) {
                  setCurrState(currState === "VerifySignupOtp" ? "SignUp" : "Login");
                  setOtp("");
                } else {
                  navigate('/login');
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                borderRadius: '12px',
                padding: '9px 16px',
                color: '#ffffff',
                fontSize: '13.5px',
                fontWeight: 700,
                cursor: 'pointer',
                zIndex: 1,
                width: 'fit-content',
                transition: 'background 0.2s ease',
              }}
            >
              <FontAwesomeIcon icon={faArrowLeft} style={{ fontSize: '13px' }} />
              {isOtpState ? "Back to Form" : "Back to Roles"}
            </button>

            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={{ zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBlock: '32px' }}
            >
              <div style={{ width: '68px', height: '68px', borderRadius: '20px', backgroundColor: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', border: '1px solid rgba(255,255,255,0.25)' }}>
                <FontAwesomeIcon icon={faUserGraduate} style={{ fontSize: '30px', color: '#ffffff' }} />
              </div>

              <h1 style={{ fontSize: '34px', fontWeight: 900, color: '#ffffff', margin: '0 0 12px', lineHeight: 1.2, letterSpacing: '-0.03em' }}>
                Unlock Your<br />Potential.
              </h1>
              <p style={{ fontSize: '14.5px', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.65, margin: '0 0 32px' }}>
                Connect with alumni mentors, explore job opportunities, and build relationships that accelerate your career.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <PanelBullet icon={faGraduationCap} text="Access alumni mentors in your field" />
                <PanelBullet icon={faBriefcase}     text="Browse curated jobs & internships" />
                <PanelBullet icon={faStar}          text="Attend exclusive alumni events" />
                <PanelBullet icon={faShieldAlt}     text="Verified, secure alumni network" />
              </div>
            </motion.div>

            <p style={{ fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.6)', zIndex: 1, margin: 0, fontWeight: 500 }}>
              © {new Date().getFullYear()} ConnectAlum. Empowering Students.
            </p>
          </div>

          {/* Right Form Panel */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '52px 48px',
            }}
          >
            <AnimatePresence mode="wait">
              {/* ── OTP Verification View ── */}
              {isOtpState ? (
                <motion.div
                  key="otp-view"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <div style={{ marginBottom: '28px' }}>
                    <div style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: '7px', 
                      backgroundColor: currState === "VerifySecurityOtp" ? '#fef2f2' : '#eff6ff', 
                      border: `1px solid ${currState === "VerifySecurityOtp" ? '#fecaca' : '#bfdbfe'}`, 
                      borderRadius: '999px', 
                      padding: '5px 14px', 
                      fontSize: '12px', 
                      fontWeight: 750, 
                      color: currState === "VerifySecurityOtp" ? '#dc2626' : '#1d4ed8', 
                      marginBottom: '14px', 
                      letterSpacing: '0.04em' 
                    }}>
                      <FontAwesomeIcon icon={currState === "VerifySecurityOtp" ? faExclamationTriangle : faShieldAlt} style={{ fontSize: '11px' }} />
                      {currState === "VerifySecurityOtp" ? "SECURITY RATE-LIMIT OTP" : "EMAIL OTP VERIFICATION"}
                    </div>
                    <h2 style={{ fontSize: '26px', fontWeight: 850, color: '#0f172a', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
                      {currState === "VerifySecurityOtp" ? "Security Verification" : "Verify Your Email"}
                    </h2>
                    <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                      We sent a 6-digit verification code to <strong style={{ color: '#0f172a' }}>{data.email}</strong>. Please enter it below to proceed.
                    </p>
                  </div>

                  <form onSubmit={currState === "VerifySignupOtp" ? onVerifySignupOtp : onVerifySecurityOtp} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          backgroundColor: '#f8fafc',
                          border: '2px solid #2563eb',
                          borderRadius: '16px',
                          padding: '0 18px',
                          boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.12)',
                        }}
                      >
                        <FontAwesomeIcon icon={faKey} style={{ color: '#2563eb', fontSize: '16px' }} />
                        <input
                          type="text"
                          required
                          maxLength={6}
                          placeholder="Enter 6-digit OTP"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                          autoFocus
                          style={{
                            flex: 1,
                            border: 'none',
                            outline: 'none',
                            background: 'transparent',
                            padding: '16px 0',
                            fontSize: '20px',
                            letterSpacing: '8px',
                            fontWeight: 800,
                            color: '#0f172a',
                            textAlign: 'center',
                          }}
                        />
                      </div>
                      <span style={{ fontSize: '12px', color: '#94a3b8', display: 'block', marginTop: '8px', textAlign: 'center' }}>
                        ⏳ Code expires in 10 minutes
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading || otp.length < 6}
                      style={{
                        width: '100%',
                        padding: '15px',
                        background: (loading || otp.length < 6) ? '#93c5fd' : 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
                        border: 'none',
                        borderRadius: '16px',
                        color: '#ffffff',
                        fontSize: '15.5px',
                        fontWeight: 800,
                        cursor: (loading || otp.length < 6) ? 'not-allowed' : 'pointer',
                        boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {loading ? 'Verifying Code...' : (currState === "VerifySignupOtp" ? "Verify & Activate Account" : "Verify & Sign In")}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
                      <button
                        type="button"
                        onClick={onResendOtp}
                        disabled={cooldown > 0 || loading}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: cooldown > 0 ? '#94a3b8' : '#2563eb',
                          fontWeight: 700,
                          fontSize: '13.5px',
                          cursor: cooldown > 0 ? 'default' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <FontAwesomeIcon icon={faRedo} style={{ fontSize: '12px' }} />
                        {cooldown > 0 ? `Resend Code in ${cooldown}s` : "Resend Verification Code"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setCurrState(currState === "VerifySignupOtp" ? "SignUp" : "Login");
                          setOtp("");
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#64748b',
                          fontWeight: 600,
                          fontSize: '13px',
                          cursor: 'pointer',
                        }}
                      >
                        Change Details
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                /* ── Standard Login / Signup Form ── */
                <motion.div
                  key={currState}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <div style={{ marginBottom: '32px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '999px', padding: '5px 14px', fontSize: '12px', fontWeight: 750, color: '#1d4ed8', marginBottom: '16px', letterSpacing: '0.04em' }}>
                      <FontAwesomeIcon icon={faUserGraduate} style={{ fontSize: '11px' }} />
                      {currState === "Login" ? "STUDENT LOGIN" : "STUDENT REGISTRATION"}
                    </div>
                    <h2 style={{ fontSize: '28px', fontWeight: 850, color: '#0f172a', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
                      {currState === "Login" ? "Welcome Back!" : "Create Your Account"}
                    </h2>
                    <p style={{ fontSize: '14.5px', color: '#64748b', margin: 0, fontWeight: 500 }}>
                      {currState === "Login" ? "Sign in to access your student dashboard." : "Join the ConnectAlum student community today."}
                    </p>
                  </div>

                  <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {currState === "SignUp" && (
                      <InputField icon={faUser} type="text" name="name" placeholder="Full Name" value={data.name} onChange={onChangeHandler} />
                    )}

                    <InputField icon={faEnvelope} type="email" name="email" placeholder="Email Address" value={data.email} onChange={onChangeHandler} />

                    <InputField
                      icon={faLock}
                      type={showPass ? "text" : "password"}
                      name="password"
                      placeholder="Password"
                      value={data.password}
                      onChange={onChangeHandler}
                      right={
                        <button
                          type="button"
                          onClick={() => setShowPass(p => !p)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0 }}
                        >
                          <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} style={{ fontSize: '15px' }} />
                        </button>
                      }
                    />

                    {currState === "Login" && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <a href="#" style={{ fontSize: '13px', fontWeight: 650, color: '#2563eb', textDecoration: 'none' }}>
                          Forgot password?
                        </a>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      style={{
                        width: '100%',
                        padding: '15px',
                        background: loading ? '#93c5fd' : 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
                        border: 'none',
                        borderRadius: '16px',
                        color: '#ffffff',
                        fontSize: '15.5px',
                        fontWeight: 800,
                        cursor: loading ? 'wait' : 'pointer',
                        boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
                        transition: 'all 0.25s ease',
                        marginTop: '6px',
                      }}
                    >
                      {loading ? 'Please wait...' : (currState === "SignUp" ? "Send Verification OTP" : "Sign In to Dashboard")}
                    </button>
                  </form>

                  <div style={{ marginTop: '28px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    {currState === "Login" ? (
                      <p style={{ fontSize: '14px', color: '#64748b', margin: 0, fontWeight: 500 }}>
                        New to ConnectAlum?{' '}
                        <button
                          onClick={() => setCurrState("SignUp")}
                          style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 750, cursor: 'pointer', fontSize: '14px', padding: 0 }}
                        >
                          Create an account →
                        </button>
                      </p>
                    ) : (
                      <p style={{ fontSize: '14px', color: '#64748b', margin: 0, fontWeight: 500 }}>
                        Already have an account?{' '}
                        <button
                          onClick={() => setCurrState("Login")}
                          style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 750, cursor: 'pointer', fontSize: '14px', padding: 0 }}
                        >
                          Sign in here →
                        </button>
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default StudentLogin;

