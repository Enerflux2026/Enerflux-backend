import React, { useState } from 'react';
import { Zap, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import './Login.css';

const Login = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  
  // Password Validation Criteria
  const hasLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isPasswordValid = hasLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      // The signed-in user info
      const user = result.user;
      console.log('Google Sign-In Success:', user);
      onLogin({
        name: user.displayName || 'Google User',
        email: user.email,
        photoURL: user.photoURL
      });
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      setErrorMsg(error.message || 'Failed to sign in with Google');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isSignup) {
      if (!isPasswordValid) {
        setErrorMsg('Please ensure your password meets all criteria.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
      if (email && password && fullName) {
        // Switch to login view instead of automatically logging in
        setSuccessMsg('Account created successfully! Please log in.');
        setIsSignup(false);
        setPassword('');
        setConfirmPassword('');
      }
    } else {
      if (email && password) {
        onLogin({
          name: fullName || 'Demo User',
          email: email
        });
      }
    }
  };

  return (
    <div className="auth-container">
      {/* Left Panel: Branding & Imagery */}
      <div className="auth-branding">
        <div className="branding-content">
          <div className="branding-logo">
            <a href="https://enerflux.net/">
              <img src="/Enerflux Logo.svg" alt="EnerFlux Logo" style={{ width: '200px', height: 'auto' }} />
            </a>
          </div>
          <h1 className="branding-title">
            Optimize Energy Flow<br />With AI Precision
          </h1>
        </div>
        <div className="branding-image-wrapper">
          <img 
            src="/enerflux_branding.jpg" 
            alt="AI Energy Optimization" 
            className="branding-image"
          />
        </div>
      </div>

      {/* Right Panel: Form */}
      <div className="auth-form-section">
        <div className="auth-form-container">
          <h2 className="form-title">{isSignup ? 'Create Account' : 'Sign In'}</h2>
          
          <div className="social-login-group">
            <button 
              type="button"
              className="social-btn" 
              style={{ flex: 'none', width: '100%' }}
              onClick={handleGoogleSignIn}
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width="20" height="20" />
              <span>{isSignup ? 'sign up with Google' : 'sign in with Google'}</span>
            </button>
          </div>

          <div className="divider">
            <span>- OR -</span>
          </div>

          {errorMsg && (
            <div style={{ color: 'var(--accent-secondary)', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>
              {errorMsg}
            </div>
          )}

          {successMsg && !isSignup && (
            <div style={{ color: '#4ade80', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            {isSignup && (
              <div className="form-group-minimal">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required 
                />
              </div>
            )}

            <div className="form-group-minimal">
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <div className="form-group-minimal password-group">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setIsPasswordFocused(true)}
                onBlur={() => setIsPasswordFocused(false)}
                required 
              />
              <button 
                type="button" 
                className="toggle-password" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {isSignup && (isPasswordFocused || password.length > 0) && (
              <div className="password-validator">
                <div className={`validator-item ${hasLength ? 'valid' : ''}`}>
                  <span className="validator-icon">{hasLength ? '✓' : '○'}</span> At least 8 characters
                </div>
                <div className={`validator-item ${hasUpperCase ? 'valid' : ''}`}>
                  <span className="validator-icon">{hasUpperCase ? '✓' : '○'}</span> Uppercase letter
                </div>
                <div className={`validator-item ${hasLowerCase ? 'valid' : ''}`}>
                  <span className="validator-icon">{hasLowerCase ? '✓' : '○'}</span> Lowercase letter
                </div>
                <div className={`validator-item ${hasNumber ? 'valid' : ''}`}>
                  <span className="validator-icon">{hasNumber ? '✓' : '○'}</span> Number
                </div>
                <div className={`validator-item ${hasSpecialChar ? 'valid' : ''}`}>
                  <span className="validator-icon">{hasSpecialChar ? '✓' : '○'}</span> Special character
                </div>
              </div>
            )}

            {isSignup && (
              <div className="form-group-minimal password-group">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="Confirm Password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required 
                />
                <button 
                  type="button" 
                  className="toggle-password" 
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            )}

            <button type="submit" className="primary-action-btn">
              {isSignup ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="auth-toggle">
            {isSignup ? (
              <p>Already have an account? <span onClick={() => { setIsSignup(false); setErrorMsg(''); setSuccessMsg(''); }} className="toggle-link">Log in</span></p>
            ) : (
              <p>Don't have an account? <span onClick={() => { setIsSignup(true); setErrorMsg(''); setSuccessMsg(''); }} className="toggle-link">Sign up</span></p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
