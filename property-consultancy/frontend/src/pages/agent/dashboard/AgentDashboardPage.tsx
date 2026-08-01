import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../../../api/dashboardApi';
import { useAuthStore } from '../../../store/authStore';

export default function AgentDashboardPage() {
  const { user } = useAuthStore();

  const { data, isLoading, error } = useQuery({
    queryKey: ['agentDashboard', user?.id],
    queryFn: () => dashboardApi.getAgentDashboard(user!.id).then(r => r.data.data),
    enabled: !!user?.id,
  });

  if (isLoading) return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600" />
    </div>
  );

  if (error) return <p className="text-red-500">Failed to load dashboard.</p>;

  const stats = [
    { label: 'My Properties', value: data?.myProperties ?? 0, color: 'bg-blue-100 text-blue-700' },
    { label: 'My Clients', value: data?.myClients ?? 0, color: 'bg-purple-100 text-purple-700' },
    { label: 'Active Inquiries', value: data?.myActiveInquiries ?? 0, color: 'bg-yellow-100 text-yellow-700' },
    { label: 'Visits This Month', value: data?.myVisitsThisMonth ?? 0, color: 'bg-orange-100 text-orange-700' },
    { label: 'Closed Deals', value: data?.myClosedDeals ?? 0, color: 'bg-green-100 text-green-700' },
    { label: 'Commission Earned', value: `₹${data?.myCommissionEarned?.toLocaleString() ?? 0}`, color: 'bg-indigo-100 text-indigo-700' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Welcome, {user?.firstName}!
      </h2>
      <p className="text-gray-500 mb-8">Your performance overview</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-xl shadow-sm p-6">
            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-3 ${s.color}`}>
              {s.label}
            </span>
            <p className="text-3xl font-bold text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
