import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';

// reads the expiry time (exp) from the JWT
function getExpiry(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000;
  } catch (error) {
    return null;
  }
}

function Dashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [remaining, setRemaining] = useState('');

  // bonus: token expiration - show how long the token is still valid
  useEffect(() => {
    const expiry = getExpiry(token);
    if (!expiry) return;

    const tick = () => {
      const left = expiry - Date.now();
      if (left <= 0) {
        setRemaining('expired');
        logout().then(() => navigate('/login?expired=1'));
        return;
      }
      const minutes = Math.floor(left / 60000);
      const seconds = Math.floor((left % 60000) / 1000);
      setRemaining(minutes + 'm ' + String(seconds).padStart(2, '0') + 's');
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  if (!user) {
    return <p className="center-text">Loading...</p>;
  }

  const joined = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN')
    : '-';

  return (
    <>
      <Navbar />
      <div className="page wide">
        <div className="card">
          <h1>Dashboard</h1>
          <p className="subtitle">
            This page is protected, you can only see it with a valid JWT.
          </p>

          <div className="success">
            Welcome back, {user.name}! You are logged in.
          </div>

          <h2>Your information</h2>
          <div className="info-row">
            <span className="info-label">Name</span>
            <span>{user.name}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Email</span>
            <span>{user.email}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Role</span>
            <span>
              <span className={'badge' + (user.role === 'admin' ? ' admin' : '')}>
                {user.role}
              </span>
            </span>
          </div>
          <div className="info-row">
            <span className="info-label">Member since</span>
            <span>{joined}</span>
          </div>
          <div className="info-row">
            <span className="info-label">User id</span>
            <span className="mono">{user.id || user._id}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Session expires in</span>
            <span>{remaining}</span>
          </div>

          {user.role === 'admin' && (
            <p className="switch-line">
              You are an admin. <Link to="/admin">Open the users list</Link>
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Dashboard;
