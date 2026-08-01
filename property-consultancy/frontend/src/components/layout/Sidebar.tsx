import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/properties', label: 'Properties' },
  { to: '/clients', label: 'Clients' },
  { to: '/inquiries', label: 'Inquiries' },
  { to: '/visits', label: 'Site Visits' },
  { to: '/deals', label: 'Deals' },
  { to: '/commissions', label: 'Commissions' },
];

export default function Sidebar() {
  const { user, clearAuth } = useAuthStore();

  return (
    <div className="flex flex-col w-64 bg-gray-900 min-h-screen">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-white text-xl font-bold">PropConsult</h1>
        <p className="text-gray-400 text-sm mt-1">
          {user?.firstName} {user?.lastName}
        </p>
        <span className="inline-block mt-1 px-2 py-0.5 bg-blue-600 text-white text-xs rounded">
          {user?.role}
        </span>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center px-4 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={clearAuth}
          className="px-4 py-2.5 w-full text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg text-sm transition-colors text-left"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
