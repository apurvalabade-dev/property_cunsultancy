import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function PublicNavbar() {
  const { isAuthenticated, user } = useAuthStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const getDashboardPath = () => {
    if (user?.role === 'ADMIN') return '/admin/dashboard';
    if (user?.role === 'AGENT') return '/agent/dashboard';
    if (user?.role === 'CUSTOMER') return '/customer/dashboard';
    return '/login';
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-blue-700 font-bold text-xl">PropConsult</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-blue-700 text-sm font-medium">Home</Link>
            <Link to="/properties" className="text-gray-600 hover:text-blue-700 text-sm font-medium">Properties</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-700 text-sm font-medium">About Us</Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-700 text-sm font-medium">Contact</Link>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <button
                onClick={() => navigate(getDashboardPath())}
                className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800"
              >
                Dashboard
              </button>
            ) : (
              <>
                <Link to="/login"
                  className="text-gray-600 hover:text-blue-700 text-sm font-medium px-4 py-2">
                  Login
                </Link>
                <Link to="/register"
                  className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
