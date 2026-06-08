import { Link, useLocation } from 'react-router-dom';
import { User, Package, MapPin, LogOut } from 'lucide-react';
import './Dashboard.css';

export function DashboardLayout({ children }) {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="container section-padding animate-fade-in">
      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="user-info-card">
            <div className="user-avatar">
              <User size={32} />
            </div>
            <div>
              <h3>John Doe</h3>
              <p className="text-muted text-sm">john@example.com</p>
            </div>
          </div>
          
          <nav className="dashboard-nav">
            <Link to="/profile" className={`nav-item ${currentPath === '/profile' ? 'active' : ''}`}>
              <User size={18} /> My Profile
            </Link>
            <Link to="/orders" className={`nav-item ${currentPath === '/orders' ? 'active' : ''}`}>
              <Package size={18} /> Order History
            </Link>
            <Link to="/track" className={`nav-item ${currentPath === '/track' ? 'active' : ''}`}>
              <MapPin size={18} /> Track Order
            </Link>
            <Link to="/login" className="nav-item text-error mt-auto">
              <LogOut size={18} /> Logout
            </Link>
          </nav>
        </aside>
        
        <main className="dashboard-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function Profile() {
  return (
    <DashboardLayout>
      <div className="dashboard-panel">
        <h2 className="panel-title">My Profile</h2>
        
        <form className="profile-form mt-6" onSubmit={(e) => e.preventDefault()}>
          <div className="form-grid">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" defaultValue="John" />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" defaultValue="Doe" />
            </div>
            <div className="form-group full-width">
              <label>Email Address</label>
              <input type="email" defaultValue="john@example.com" />
            </div>
            <div className="form-group full-width">
              <label>Phone Number</label>
              <input type="tel" defaultValue="+1 (555) 123-4567" />
            </div>
          </div>
          <button type="submit" className="btn btn-primary mt-6">Save Changes</button>
        </form>

        <h2 className="panel-title mt-12">Change Password</h2>
        <form className="profile-form mt-6" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group full-width">
            <label>Current Password</label>
            <input type="password" />
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>New Password</label>
              <input type="password" />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" />
            </div>
          </div>
          <button type="submit" className="btn btn-primary mt-6">Update Password</button>
        </form>
      </div>
    </DashboardLayout>
  );
}
