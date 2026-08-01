import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../../api/dashboardApi';
import { useAuthStore } from '../../store/authStore';

interface StatCardProps {
  title: string;
  value: number | string;
  color: string;
}

function StatCard({ title, value, color }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${color}`}>
        {title}
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'ADMIN';

  const { data: adminData, isLoading: adminLoading, error: adminError } = useQuery({
    queryKey: ['adminDashboard'],
    queryFn: () => dashboardApi.getAdminDashboard().then(r => r.data.data),
    enabled: isAdmin,
  });

  const { data: agentData, isLoading: agentLoading, error: agentError } = useQuery({
    queryKey: ['agentDashboard', user?.id],
    queryFn: () => dashboardApi.getAgentDashboard(user!.id).then(r => r.data.data),
    enabled: !isAdmin && !!user?.id,
  });

  const isLoading = adminLoading || agentLoading;
  const error = adminError || agentError;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-red-500">Failed to load dashboard. Is the backend running?</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {isAdmin ? 'Admin Dashboard' : 'My Dashboard'}
      </h2>

      {isAdmin && adminData && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <StatCard title="Total Properties" value={adminData.totalProperties} color="bg-blue-100 text-blue-700" />
          <StatCard title="Available" value={adminData.availableProperties} color="bg-green-100 text-green-700" />
          <StatCard title="Sold" value={adminData.soldProperties} color="bg-red-100 text-red-700" />
          <StatCard title="Rented" value={adminData.rentedProperties} color="bg-yellow-100 text-yellow-700" />
          <StatCard title="Total Clients" value={adminData.totalClients} color="bg-purple-100 text-purple-700" />
          <StatCard title="Buyers" value={adminData.totalBuyers} color="bg-indigo-100 text-indigo-700" />
          <StatCard title="Sellers" value={adminData.totalSellers} color="bg-pink-100 text-pink-700" />
          <StatCard title="Active Inquiries" value={adminData.activeInquiries} color="bg-orange-100 text-orange-700" />
          <StatCard title="Visits This Month" value={adminData.visitsThisMonth} color="bg-teal-100 text-teal-700" />
          <StatCard title="Closed Deals" value={adminData.closedDeals} color="bg-green-100 text-green-700" />
          <StatCard title="Total Revenue" value={`₹${adminData.totalRevenue?.toLocaleString()}`} color="bg-blue-100 text-blue-700" />
          <StatCard title="Commission Paid" value={`₹${adminData.totalCommissionPaid?.toLocaleString()}`} color="bg-gray-100 text-gray-700" />
        </div>
      )}

      {!isAdmin && agentData && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="My Properties" value={agentData.myProperties} color="bg-blue-100 text-blue-700" />
          <StatCard title="My Clients" value={agentData.myClients} color="bg-purple-100 text-purple-700" />
          <StatCard title="Active Inquiries" value={agentData.myActiveInquiries} color="bg-orange-100 text-orange-700" />
          <StatCard title="Visits This Month" value={agentData.myVisitsThisMonth} color="bg-teal-100 text-teal-700" />
          <StatCard title="Closed Deals" value={agentData.myClosedDeals} color="bg-green-100 text-green-700" />
          <StatCard title="Commission Earned" value={`₹${agentData.myCommissionEarned?.toLocaleString()}`} color="bg-indigo-100 text-indigo-700" />
        </div>
      )}
    </div>
  );
}
