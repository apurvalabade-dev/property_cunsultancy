import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../../store/authStore';
import api from '../../../api/axios';

export default function CustomerDashboardPage() {
  const { user } = useAuthStore();

  const { data: appointments } = useQuery({
    queryKey: ['customerAppointments', user?.id],
    queryFn: () => api.get(`/appointments/customer/${user?.id}`).then(r => r.data.data),
    enabled: !!user?.id,
  });

  const { data: saved } = useQuery({
    queryKey: ['savedProperties', user?.id],
    queryFn: () => api.get('/saved-properties', { params: { customerId: user?.id } }).then(r => r.data.data),
    enabled: !!user?.id,
  });

  const stats = [
    { label: 'Saved Properties', value: saved?.totalElements ?? 0, color: 'bg-blue-100 text-blue-700' },
    { label: 'My Appointments', value: appointments?.totalElements ?? 0, color: 'bg-green-100 text-green-700' },
    { label: 'Pending', value: appointments?.content?.filter((a: any) => a.status === 'PENDING').length ?? 0, color: 'bg-yellow-100 text-yellow-700' },
    { label: 'Confirmed', value: appointments?.content?.filter((a: any) => a.status === 'CONFIRMED').length ?? 0, color: 'bg-purple-100 text-purple-700' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Welcome, {user?.firstName}!
      </h2>
      <p className="text-gray-500 mb-8">Here's an overview of your property activity</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-xl shadow-sm p-6">
            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-2 ${s.color}`}>
              {s.label}
            </span>
            <p className="text-3xl font-bold text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Recent Appointments</h3>
        {appointments?.content?.length === 0 ? (
          <p className="text-gray-400 text-sm">No appointments yet. Browse properties to book one.</p>
        ) : (
          <div className="space-y-3">
            {appointments?.content?.slice(0, 5).map((a: any) => (
              <div key={a.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 text-sm">{a.propertyTitle}</p>
                  <p className="text-gray-500 text-xs">{a.appointmentDate} at {a.appointmentTime}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  a.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                  a.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
