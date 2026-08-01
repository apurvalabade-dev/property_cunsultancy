import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../../store/authStore';
import api from '../../../api/axios';

export default function CustomerAppointmentsPage() {
  const { user } = useAuthStore();

  const { data, isLoading } = useQuery({
    queryKey: ['customerAppointments', user?.id],
    queryFn: () => api.get(`/appointments/customer/${user?.id}`, { params: { page: 0, size: 20 } }).then(r => r.data.data),
    enabled: !!user?.id,
  });

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    CONFIRMED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700',
    COMPLETED: 'bg-gray-100 text-gray-600',
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">My Appointments</h2>
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Property','Date','Time','Status','Message'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-gray-600 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data?.content?.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">
                    No appointments yet.
                  </td>
                </tr>
              )}
              {data?.content?.map((a: any) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{a.propertyTitle}</td>
                  <td className="px-4 py-3 text-gray-600">{a.appointmentDate}</td>
                  <td className="px-4 py-3 text-gray-600">{a.appointmentTime}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[a.status]}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{a.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
