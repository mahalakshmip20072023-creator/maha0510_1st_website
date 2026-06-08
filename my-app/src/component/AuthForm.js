import { useState } from 'react';

function AuthForm({ onAuthenticate }) {
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const toggleMode = () => {
    setMode((currentMode) => (currentMode === 'login' ? 'signup' : 'login'));
    setMessage('');
    setErrors({});
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (mode === 'signup' && !formData.name.trim()) {
      newErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    if (mode === 'signup') {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password.';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match.';
      }
    }

    return newErrors;
  };

  const playLoginSound = () => {
    if (typeof window === 'undefined') {
      return;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      return;
    }

    const audioCtx = new AudioContext();
    const gainNode = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const baseFreq = 660;

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);
    osc2.frequency.setValueAtTime(baseFreq * 1.5, audioCtx.currentTime);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1080, audioCtx.currentTime);
    filter.Q.setValueAtTime(10, audioCtx.currentTime);

    gainNode.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 0.04);
    gainNode.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.35);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.7);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode).connect(audioCtx.destination);

    osc1.start(audioCtx.currentTime);
    osc2.start(audioCtx.currentTime);
    osc1.stop(audioCtx.currentTime + 0.7);
    osc2.stop(audioCtx.currentTime + 0.7);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setMessage('Please fix the errors and try again.');
      return;
    }

    if (mode === 'login') {
      const successText = `Login successful for ${formData.email}.`;
      setMessage(successText);
      playLoginSound();
      onAuthenticate?.(formData.email);
    } else {
      const successText = `Account created successfully for ${formData.name || formData.email}.`;
      setMessage(successText);
      onAuthenticate?.(formData.name || formData.email);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="card-glitter" />
        <div className="rose rose-top-right" />
        <div className="rose rose-bottom-left" />
        <div className="auth-header">
          <h1 className={mode === 'login' ? 'login-heading' : ''}>
            {mode === 'login' ? 'Login' : 'Sign Up'}
          </h1>
          <p>
            {mode === 'login'
              ? 'Enter your email and password to access your account.'
              : 'Create a new account to get started.'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {mode === 'signup' && (
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
              />
              {errors.name && <div className="field-error">{errors.name}</div>}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            {errors.email && <div className="field-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
            {errors.password && <div className="field-error">{errors.password}</div>}
          </div>

          {mode === 'signup' && (
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat your password"
              />
              {errors.confirmPassword && (
                <div className="field-error">{errors.confirmPassword}</div>
              )}
            </div>
          )}

          <button className={`submit-button ${mode === 'login' ? 'login-btn' : 'signup-btn'}`} type="submit">
            {mode === 'login' ? 'Login' : 'Create Account'}
          </button>

          {message && <div className="message">{message}</div>}
        </form>

        <button type="button" className="auth-toggle" onClick={toggleMode}>
          {mode === 'login'
            ? "Don't have an account? Sign up"
            : 'Already have an account? Log in'}
        </button>
      </div>
    </div>
  );
}

export default AuthForm;
