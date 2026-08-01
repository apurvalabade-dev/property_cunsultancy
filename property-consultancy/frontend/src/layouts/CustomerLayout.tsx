import { Outlet, Navigate, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const navItems = [
  { to: '/customer/dashboard', label: 'Dashboard' },
  { to: '/customer/saved', label: 'Saved Properties' },
  { to: '/customer/appointments', label: 'My Appointments' },
  { to: '/customer/enquiries', label: 'My Enquiries' },
  { to: '/customer/profile', label: 'Profile' },
];

export default function CustomerLayout() {
  const { user, clearAuth, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  if (!isAuthenticated || user?.role !== 'CUSTOMER') {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ width: '240px', background: '#1e3a8a', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '24px 16px', borderBottom: '1px solid #1e40af' }}>
          <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>PropConsult</div>
          <div style={{ color: '#bfdbfe', fontSize: '13px', marginTop: '4px' }}>{user?.firstName} {user?.lastName}</div>
          <div style={{ display: 'inline-block', marginTop: '6px', background: '#3b82f6', color: 'white', fontSize: '11px', padding: '2px 8px', borderRadius: '4px' }}>CUSTOMER</div>
        </div>
        <div style={{ flex: 1, padding: '16px 8px', overflowY: 'auto' }}>
          {navItems.map(({ to, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              display: 'block', padding: '10px 16px', marginBottom: '2px',
              borderRadius: '8px', fontSize: '14px', textDecoration: 'none',
              background: isActive ? '#2563eb' : 'transparent',
              color: isActive ? 'white' : '#bfdbfe',
            })}>
              {label}
            </NavLink>
          ))}
        </div>
        <div style={{ padding: '16px', borderTop: '1px solid #1e40af', flexShrink: 0 }}>
          <button
            onClick={() => { clearAuth(); navigate('/'); }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '10px 16px', background: 'transparent', border: '1px solid #1e40af', borderRadius: '8px', color: '#bfdbfe', fontSize: '14px', cursor: 'pointer' }}
          >
            🚪 Logout
          </button>
        </div>
      </div>
      <main style={{ flex: 1, padding: '32px', overflowY: 'auto', background: '#f3f4f6' }}>
        <Outlet />
      </main>
    </div>
  );
}
