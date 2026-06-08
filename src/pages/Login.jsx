import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-container">
        <div className="auth-header text-center">
          <h1 className="font-display">Welcome Back</h1>
          <p className="text-muted">Enter your details to access your account</p>
        </div>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon-left" />
              <input type="email" required placeholder="name@example.com" />
            </div>
          </div>

          <div className="form-group">
            <div className="flex justify-between">
              <label>Password</label>
              <a href="#" className="forgot-password">Forgot Password?</a>
            </div>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon-left" />
              <input type="password" required placeholder="••••••••" />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Sign In <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-footer text-center mt-6">
          <p className="text-muted">
            Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
