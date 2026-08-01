import { Outlet, Navigate, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const navItems = [
  { to: '/agent/dashboard', label: 'Dashboard' },
  { to: '/agent/properties', label: 'My Properties' },
  { to: '/agent/clients', label: 'My Clients' },
  { to: '/agent/inquiries', label: 'My Inquiries' },
  { to: '/agent/appointments', label: 'Appointments' },
  { to: '/agent/visits', label: 'Site Visits' },
  { to: '/agent/deals', label: 'My Deals' },
  { to: '/agent/commissions', label: 'Commissions' },
];

export default function AgentLayout() {
  const { user, clearAuth, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  if (!isAuthenticated || user?.role !== 'AGENT') {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ width: '240px', background: '#111827', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '24px 16px', borderBottom: '1px solid #374151' }}>
          <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>PropConsult</div>
          <div style={{ color: '#9ca3af', fontSize: '13px', marginTop: '4px' }}>{user?.firstName} {user?.lastName}</div>
          <div style={{ display: 'inline-block', marginTop: '6px', background: '#16a34a', color: 'white', fontSize: '11px', padding: '2px 8px', borderRadius: '4px' }}>AGENT</div>
        </div>
        <div style={{ flex: 1, padding: '16px 8px', overflowY: 'auto' }}>
          {navItems.map(({ to, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              display: 'block', padding: '10px 16px', marginBottom: '2px',
              borderRadius: '8px', fontSize: '14px', textDecoration: 'none',
              background: isActive ? '#16a34a' : 'transparent',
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
