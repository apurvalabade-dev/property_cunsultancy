
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/axios';

interface Commission {
  id: number;
  dealId: number;
  agentId: string;
  commissionRate: number;
  commissionAmount: number;
  paidStatus: string;
  createdAt: string;
}

export default function CommissionsPage() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['commissions'],
    queryFn: () => api.get('/commissions', { params: { page: 0, size: 20 } }).then(r => r.data.data),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, paidStatus }: { id: number; paidStatus: string }) =>
      api.patch(`/commissions/${id}/status`, { paidStatus }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['commissions'] }),
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Commissions</h2>
      </div>

      {isLoading ? (
        <div className="flex justify-center h-32 items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Deal ID','Agent','Rate','Amount','Status','Date'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-gray-600 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data?.content?.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">
                    No commissions yet. Close a deal to generate one.
                  </td>
                </tr>
              )}
              {data?.content?.map((c: Commission) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-600">#{c.dealId}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{c.agentId?.slice(0,8)}...</td>
                  <td className="px-4 py-3 text-gray-600">{c.commissionRate}%</td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    ₹{c.commissionAmount?.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={c.paidStatus}
                      onChange={e => statusMutation.mutate({ id: c.id, paidStatus: e.target.value })}
                      className={`text-xs px-2 py-1 rounded-full font-medium border-0 cursor-pointer ${
                        c.paidStatus === 'PAID'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="PAID">PAID</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
