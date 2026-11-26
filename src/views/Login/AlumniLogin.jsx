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
  faBuilding, faEye, faEyeSlash, faGraduationCap,
  faUsers, faBriefcase, faHandshake, faShieldAlt,
  faKey, faRedo, faExclamationTriangle
} from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-hot-toast";

/* ── Dark Input Field ────────────────────────────────────── */
const DarkInput = ({ icon, type, name, placeholder, value, onChange, right }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        backgroundColor: focused ? '#1e293b' : '#0f172a',
        border: `1.5px solid ${focused ? '#f59e0b' : '#334155'}`,
        borderRadius: '16px',
        padding: '0 18px',
        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: focused ? '0 0 0 4px rgba(245, 158, 11, 0.12)' : 'none',
      }}
    >
      <FontAwesomeIcon
        icon={icon}
        style={{ color: focused ? '#f59e0b' : '#475569', fontSize: '15px', flexShrink: 0, transition: 'color 0.2s' }}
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
          color: '#f8fafc',
          fontWeight: 550,
        }}
      />
      {right}
    </div>
  );
};

/* ── Panel Bullet ───────────────────────────────────────── */
const PanelBullet = ({ icon, text }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
    <div
      style={{
        width: '36px',
        height: '36px',
        borderRadius: '12px',
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        border: '1px solid rgba(245, 158, 11, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <FontAwesomeIcon icon={icon} style={{ fontSize: '14px', color: '#f59e0b' }} />
    </div>
    <span style={{ fontSize: '14.5px', color: 'rgba(255, 255, 255, 0.85)', fontWeight: 550 }}>
      {text}
    </span>
  </div>
);

/* ── Alumni Login View ───────────────────────────────────── */
const AlumniLogin = () => {
  const { url, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const role = localStorage.getItem('role');
      if (token && role === 'alumni') {
        navigate('/alumni/dashboard');
      }
    }
  }, [navigate]);

  const [currState, setCurrState] = useState("Login"); // "Login" | "SignUp" | "VerifySignupOtp" | "VerifySecurityOtp"
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const [data, setData] = useState({ name: "", email: "", password: "", role: "alumni", gradYear: "", company: "" });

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
          if (res.data.role !== "alumni") {
            toast.error("Error: Incorrect role type.");
            setLoading(false);
            return;
          }
          setToken(res.data.token);
          localStorage.setItem("token", res.data.token);
          localStorage.setItem("role", res.data.role);
          toast.success("Welcome back!");
          navigate("/alumni/dashboard");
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
        toast.success(res.data.message || "Alumni account verified successfully!");
        navigate("/alumni/dashboard");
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
        if (res.data.role !== "alumni") {
          toast.error("Error: Incorrect role type.");
          setLoading(false);
          return;
        }
        setToken(res.data.token);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        toast.success("Security verification passed! Welcome back.");
        navigate("/alumni/dashboard");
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
    <div style={{ minHeight: '100vh', backgroundColor: '#090d16', display: 'flex', flexDirection: 'column' }}>
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 20px',
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: 'radial-gradient(ellipse at 70% 30%, rgba(245, 158, 11, 0.1) 0%, rgba(9, 13, 22, 1) 70%)',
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
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)',
            border: '1px solid rgba(245, 158, 11, 0.15)',
            zIndex: 1,
          }}
        >
          {/* Left Form Panel */}
          <div
            style={{
              flex: '0 0 52%',
              backgroundColor: '#0f172a',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '52px 48px',
              borderRight: '1px solid rgba(255, 255, 255, 0.05)',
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
                      backgroundColor: currState === "VerifySecurityOtp" ? 'rgba(239, 68, 68, 0.15)' : 'rgba(245,158,11,0.1)', 
                      border: `1px solid ${currState === "VerifySecurityOtp" ? 'rgba(239, 68, 68, 0.3)' : 'rgba(245,158,11,0.25)'}`, 
                      borderRadius: '999px', 
                      padding: '5px 14px', 
                      fontSize: '12px', 
                      fontWeight: 750, 
                      color: currState === "VerifySecurityOtp" ? '#ef4444' : '#f59e0b', 
                      marginBottom: '14px', 
                      letterSpacing: '0.04em' 
                    }}>
                      <FontAwesomeIcon icon={currState === "VerifySecurityOtp" ? faExclamationTriangle : faShieldAlt} style={{ fontSize: '11px' }} />
                      {currState === "VerifySecurityOtp" ? "SECURITY RATE-LIMIT OTP" : "ALUMNI OTP VERIFICATION"}
                    </div>
                    <h2 style={{ fontSize: '26px', fontWeight: 850, color: '#ffffff', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
                      {currState === "VerifySecurityOtp" ? "Security Verification" : "Verify Your Email"}
                    </h2>
                    <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: 1.5 }}>
                      We sent a 6-digit verification code to <strong style={{ color: '#f8fafc' }}>{data.email}</strong>. Please enter it below to proceed.
                    </p>
                  </div>

                  <form onSubmit={currState === "VerifySignupOtp" ? onVerifySignupOtp : onVerifySecurityOtp} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          backgroundColor: '#0f172a',
                          border: '2px solid #f59e0b',
                          borderRadius: '16px',
                          padding: '0 18px',
                          boxShadow: '0 0 0 4px rgba(245, 158, 11, 0.15)',
                        }}
                      >
                        <FontAwesomeIcon icon={faKey} style={{ color: '#f59e0b', fontSize: '16px' }} />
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
                            color: '#ffffff',
                            textAlign: 'center',
                          }}
                        />
                      </div>
                      <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginTop: '8px', textAlign: 'center' }}>
                        ⏳ Code expires in 10 minutes
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading || otp.length < 6}
                      style={{
                        width: '100%',
                        padding: '15px',
                        background: (loading || otp.length < 6) ? '#92400e' : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                        border: 'none',
                        borderRadius: '16px',
                        color: '#0f172a',
                        fontSize: '15.5px',
                        fontWeight: 800,
                        cursor: (loading || otp.length < 6) ? 'not-allowed' : 'pointer',
                        boxShadow: '0 8px 20px rgba(245, 158, 11, 0.3)',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {loading ? 'Verifying Code...' : (currState === "VerifySignupOtp" ? "Verify & Activate Alumni Account" : "Verify & Sign In")}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
                      <button
                        type="button"
                        onClick={onResendOtp}
                        disabled={cooldown > 0 || loading}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: cooldown > 0 ? '#64748b' : '#f59e0b',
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
                          color: '#94a3b8',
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
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', backgroundColor: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '999px', padding: '5px 14px', fontSize: '12px', fontWeight: 750, color: '#f59e0b', letterSpacing: '0.04em', marginBottom: '16px' }}>
                      <FontAwesomeIcon icon={faBuilding} style={{ fontSize: '11px' }} />
                      {currState === "Login" ? "ALUMNI LOGIN" : "ALUMNI REGISTRATION"}
                    </div>
                    <h2 style={{ fontSize: '28px', fontWeight: 850, color: '#ffffff', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
                      {currState === "Login" ? "Welcome Back!" : "Join the Network"}
                    </h2>
                    <p style={{ fontSize: '14.5px', color: '#94a3b8', margin: 0, fontWeight: 500 }}>
                      {currState === "Login" ? "Sign in to access the exclusive alumni directory." : "Register to start mentoring and connecting."}
                    </p>
                  </div>

                  <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {currState === "SignUp" && (
                      <>
                        <DarkInput icon={faUser}          type="text"   name="name"     placeholder="Full Name"                   value={data.name}     onChange={onChangeHandler} />
                        <DarkInput icon={faGraduationCap}  type="number" name="gradYear" placeholder="Graduation Year (e.g. 2018)" value={data.gradYear} onChange={onChangeHandler} />
                        <DarkInput icon={faBuilding}       type="text"   name="company"  placeholder="Current Company & Role"       value={data.company}  onChange={onChangeHandler} />
                      </>
                    )}

                    <DarkInput icon={faEnvelope} type="email" name="email" placeholder="Email Address" value={data.email} onChange={onChangeHandler} />

                    <DarkInput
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
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: 0 }}
                        >
                          <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} style={{ fontSize: '15px' }} />
                        </button>
                      }
                    />

                    {currState === "Login" && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <a href="#" style={{ fontSize: '13px', fontWeight: 650, color: '#f59e0b', textDecoration: 'none' }}>
                          Recover Password?
                        </a>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      style={{
                        width: '100%',
                        padding: '15px',
                        background: loading ? '#92400e' : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                        border: 'none',
                        borderRadius: '16px',
                        color: '#0f172a',
                        fontSize: '15.5px',
                        fontWeight: 800,
                        cursor: loading ? 'wait' : 'pointer',
                        boxShadow: '0 8px 20px rgba(245, 158, 11, 0.3)',
                        transition: 'all 0.25s ease',
                        marginTop: '6px',
                      }}
                    >
                      {loading ? 'Please wait...' : (currState === "SignUp" ? "Send Verification OTP" : "Access Alumni Network")}
                    </button>
                  </form>

                  <div style={{ marginTop: '28px', padding: '16px', backgroundColor: '#090d16', borderRadius: '16px', border: '1px solid #1e293b', textAlign: 'center' }}>
                    {currState === "Login" ? (
                      <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, fontWeight: 500 }}>
                        Not registered yet?{' '}
                        <button
                          onClick={() => setCurrState("SignUp")}
                          style={{ background: 'none', border: 'none', color: '#f59e0b', fontWeight: 750, cursor: 'pointer', fontSize: '14px', padding: 0 }}
                        >
                          Join the community →
                        </button>
                      </p>
                    ) : (
                      <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, fontWeight: 500 }}>
                        Already a member?{' '}
                        <button
                          onClick={() => setCurrState("Login")}
                          style={{ background: 'none', border: 'none', color: '#f59e0b', fontWeight: 750, cursor: 'pointer', fontSize: '14px', padding: 0 }}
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

          {/* Right Info Panel */}
          <div
            style={{
              flex: 1,
              background: 'linear-gradient(145deg, #181008 0%, #0f172a 60%, #090d16 100%)',
              padding: '44px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(245, 158, 11, 0.08) 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />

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
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                borderRadius: '12px',
                padding: '9px 16px',
                color: '#f59e0b',
                fontSize: '13.5px',
                fontWeight: 700,
                cursor: 'pointer',
                zIndex: 1,
                width: 'fit-content',
                marginLeft: 'auto',
                transition: 'background 0.2s ease',
              }}
            >
              {isOtpState ? "Back to Form" : "Back to Roles"}
              <FontAwesomeIcon icon={faArrowLeft} style={{ fontSize: '13px', transform: 'rotate(180deg)' }} />
            </button>

            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              style={{ zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBlock: '32px' }}
            >
              <div style={{ width: '68px', height: '68px', borderRadius: '20px', backgroundColor: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <FontAwesomeIcon icon={faBuilding} style={{ fontSize: '30px', color: '#f59e0b' }} />
              </div>

              <h1 style={{ fontSize: '34px', fontWeight: 900, color: '#ffffff', margin: '0 0 6px', lineHeight: 1.2, letterSpacing: '-0.03em' }}>
                Give Back.
              </h1>
              <h1 style={{ fontSize: '34px', fontWeight: 900, color: '#f59e0b', margin: '0 0 16px', lineHeight: 1.2, letterSpacing: '-0.03em' }}>
                Inspire.
              </h1>
              <p style={{ fontSize: '14.5px', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.65, margin: '0 0 32px' }}>
                Guide the next generation of professionals, reconnect with peers, and hire top emerging talent from your alma mater.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <PanelBullet icon={faUsers}      text="Mentor students in your domain" />
                <PanelBullet icon={faBriefcase}  text="Post exclusive job openings" />
                <PanelBullet icon={faHandshake}  text="Reconnect with fellow alumni" />
                <PanelBullet icon={faShieldAlt}  text="Verified alumni-only network" />
              </div>
            </motion.div>

            <p style={{ fontSize: '12.5px', color: 'rgba(255, 255, 255, 0.4)', zIndex: 1, margin: 0, textAlign: 'right', fontWeight: 500 }}>
              © {new Date().getFullYear()} ConnectAlum. Uniting Alumni.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AlumniLogin;

