import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';
import api from '../../../api/axios';

export default function SavedPropertiesPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['savedProperties', user?.id],
    queryFn: () => api.get('/saved-properties', { params: { customerId: user?.id, page: 0, size: 20 } }).then(r => r.data.data),
    enabled: !!user?.id,
  });

  const unsaveMutation = useMutation({
    mutationFn: (propertyId: number) =>
      api.delete(`/saved-properties/${propertyId}`, { params: { customerId: user?.id } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['savedProperties'] }),
  });

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Saved Properties</h2>
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.content?.length === 0 && (
            <p className="col-span-3 text-center py-20 text-gray-400">
              No saved properties. Browse and save properties you like.
            </p>
          )}
          {data?.content?.map((s: any) => (
            <div key={s.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 h-40 flex items-center justify-center cursor-pointer"
                onClick={() => navigate(`/properties/${s.propertyId}`)}>
                <span className="text-5xl">🏠</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{s.propertyTitle}</h3>
                <p className="text-gray-500 text-xs mb-2">{s.propertyCity}</p>
                <div className="flex justify-between items-center">
                  <p className="text-blue-700 font-bold text-sm">₹{s.propertyPrice?.toLocaleString()}</p>
                  <button
                    onClick={() => unsaveMutation.mutate(s.propertyId)}
                    className="text-red-500 hover:text-red-700 text-xs font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
