import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import AgentLayout from './layouts/AgentLayout';
import CustomerLayout from './layouts/CustomerLayout';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

import HomePage from './pages/public/home/HomePage';
import PublicPropertiesPage from './pages/public/properties/PublicPropertiesPage';
import PropertyDetailPage from './pages/public/properties/PropertyDetailPage';
import AboutPage from './pages/public/about/AboutPage';
import ContactPage from './pages/public/contact/ContactPage';

import CustomerDashboardPage from './pages/customer/dashboard/CustomerDashboardPage';
import SavedPropertiesPage from './pages/customer/saved/SavedPropertiesPage';
import CustomerAppointmentsPage from './pages/customer/appointments/CustomerAppointmentsPage';
import CustomerProfilePage from './pages/customer/profile/CustomerProfilePage';

import AgentDashboardPage from './pages/agent/dashboard/AgentDashboardPage';
import PropertiesPage from './pages/properties/PropertiesPage';
import ClientsPage from './pages/clients/ClientsPage';
import InquiriesPage from './pages/inquiries/InquiriesPage';
import VisitsPage from './pages/visits/VisitsPage';
import DealsPage from './pages/deals/DealsPage';
import CommissionsPage from './pages/commissions/CommissionsPage';

import DashboardPage from './pages/dashboard/DashboardPage';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30000 } },
});

const ComingSoon = ({ page }: { page: string }) => (
  <div className="flex items-center justify-center h-64">
    <p className="text-gray-500 text-lg">{page} — coming soon</p>
  </div>
);

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Public Website */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="properties" element={<PublicPropertiesPage />} />
            <Route path="properties/:id" element={<PropertyDetailPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>

          {/* Customer Portal */}
          <Route path="/customer" element={<CustomerLayout />}>
            <Route index element={<Navigate to="/customer/dashboard" replace />} />
            <Route path="dashboard" element={<CustomerDashboardPage />} />
            <Route path="saved" element={<SavedPropertiesPage />} />
            <Route path="appointments" element={<CustomerAppointmentsPage />} />
            <Route path="enquiries" element={<ComingSoon page="My Enquiries" />} />
            <Route path="profile" element={<CustomerProfilePage />} />
          </Route>

          {/* Agent Portal */}
          <Route path="/agent" element={<AgentLayout />}>
            <Route index element={<Navigate to="/agent/dashboard" replace />} />
            <Route path="dashboard" element={<AgentDashboardPage />} />
            <Route path="properties" element={<PropertiesPage />} />
            <Route path="clients" element={<ClientsPage />} />
            <Route path="inquiries" element={<InquiriesPage />} />
            <Route path="appointments" element={<ComingSoon page="Appointments" />} />
            <Route path="visits" element={<VisitsPage />} />
            <Route path="deals" element={<DealsPage />} />
            <Route path="commissions" element={<CommissionsPage />} />
          </Route>

          {/* Admin Portal */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="properties" element={<PropertiesPage />} />
            <Route path="clients" element={<ClientsPage />} />
            <Route path="inquiries" element={<InquiriesPage />} />
            <Route path="appointments" element={<ComingSoon page="All Appointments" />} />
            <Route path="deals" element={<DealsPage />} />
            <Route path="commissions" element={<CommissionsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
