import { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';
import api from '../api';

function Admin() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // bonus: authorization - this route only works for admin users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/auth/users');
        setUsers(res.data.users);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load users');
      }
      setLoading(false);
    };
    fetchUsers();
  }, []);

  return (
    <>
      <Navbar />
      <div className="page wide">
        <div className="card">
          <h1>All users</h1>
          <p className="subtitle">
            Admin only page. The server checks your role with the adminOnly
            middleware before sending this data.
          </p>

          {error && <div className="error">{error}</div>}
          {loading && <p>Loading...</p>}

          {!loading && !error && (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={'badge' + (u.role === 'admin' ? ' admin' : '')}>
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {user && (
            <p className="switch-line">
              Logged in as {user.email} ({user.role})
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default Admin;
