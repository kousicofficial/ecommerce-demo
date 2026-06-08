import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import './Auth.css';

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-container">
        <div className="auth-header text-center">
          <h1 className="font-display">Create Account</h1>
          <p className="text-muted">Join UrbanCart for a premium shopping experience</p>
        </div>

        <form className="auth-form" onSubmit={handleSignup}>
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-with-icon">
              <User size={18} className="input-icon-left" />
              <input type="text" required placeholder="John Doe" />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon-left" />
              <input type="email" required placeholder="name@example.com" />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon-left" />
              <input type="password" required placeholder="••••••••" />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Create Account <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-footer text-center mt-6">
          <p className="text-muted">
            Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
