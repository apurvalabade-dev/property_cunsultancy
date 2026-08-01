import { Outlet, Navigate, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/properties', label: 'Properties' },
  { to: '/admin/clients', label: 'Clients' },
  { to: '/admin/inquiries', label: 'Inquiries' },
  { to: '/admin/appointments', label: 'Appointments' },
  { to: '/admin/deals', label: 'Deals' },
  { to: '/admin/commissions', label: 'Commissions' },
];

export default function AdminLayout() {
  const { user, clearAuth, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  if (!isAuthenticated || user?.role !== 'ADMIN') {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ width: '240px', background: '#111827', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '24px 16px', borderBottom: '1px solid #374151' }}>
          <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>PropConsult</div>
          <div style={{ color: '#9ca3af', fontSize: '13px', marginTop: '4px' }}>{user?.firstName} {user?.lastName}</div>
          <div style={{ display: 'inline-block', marginTop: '6px', background: '#2563eb', color: 'white', fontSize: '11px', padding: '2px 8px', borderRadius: '4px' }}>ADMIN</div>
        </div>
        <div style={{ flex: 1, padding: '16px 8px', overflowY: 'auto' }}>
          {navItems.map(({ to, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              display: 'block', padding: '10px 16px', marginBottom: '2px',
              borderRadius: '8px', fontSize: '14px', textDecoration: 'none',
              background: isActive ? '#2563eb' : 'transparent',
              color: isActive ? 'white' : '#9ca3af',
            })}>
              {label}
            </NavLink>
          ))}
        </div>
        <div style={{ padding: '16px', borderTop: '1px solid #374151', flexShrink: 0 }}>
          <button
            onClick={() => { clearAuth(); navigate('/'); }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '10px 16px', background: 'transparent', border: '1px solid #374151', borderRadius: '8px', color: '#9ca3af', fontSize: '14px', cursor: 'pointer' }}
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
