import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { visitApi } from '../../api/visitApi';

interface Visit {
  id: number;
  propertyTitle: string;
  clientName: string;
  clientPhone: string;
  agentId: string;
  visitDate: string;
  visitTime: string;
  status: string;
  notes: string;
}

const emptyForm = {
  propertyId: '', clientId: '', agentId: '',
  inquiryId: '', visitDate: '', visitTime: '', notes: '',
};

const statusColors: Record<string, string> = {
  SCHEDULED: 'bg-blue-100 text-blue-700',
  COMPLETED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

export default function VisitsPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const { data, isLoading } = useQuery({
    queryKey: ['visits'],
    queryFn: () => visitApi.getAll({ page: 0, size: 20 }).then(r => r.data.data),
  });

  const createMutation = useMutation({
    mutationFn: (payload: object) => visitApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['visits'] });
      setShowForm(false);
      setForm(emptyForm);
    },
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      visitApi.updateStatus(id, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['visits'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => visitApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['visits'] }),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      ...form,
      propertyId: parseInt(form.propertyId),
      clientId: parseInt(form.clientId),
      inquiryId: form.inquiryId ? parseInt(form.inquiryId) : null,
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Site Visits</h2>
        <button
          onClick={() => { setShowForm(true); setForm(emptyForm); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
        >
          + Schedule Visit
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Schedule Visit</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            {([
              ['Property ID', 'propertyId', 'number'],
              ['Client ID', 'clientId', 'number'],
              ['Agent ID', 'agentId', 'text'],
              ['Inquiry ID (optional)', 'inquiryId', 'number'],
              ['Visit Date', 'visitDate', 'date'],
              ['Visit Time', 'visitTime', 'time'],
            ] as [string, string, string][]).map(([label, key, type]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input
                  type={type}
                  value={form[key as keyof typeof form]}
                  onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea
                value={form.notes}
                onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
              />
            </div>
            <div className="col-span-2 flex gap-3">
              <button type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 text-sm">
                Schedule
              </button>
              <button type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 text-sm">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center h-32 items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Property','Client','Date','Time','Status','Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-gray-600 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data?.content?.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">
                    No visits scheduled yet.
                  </td>
                </tr>
              )}
              {data?.content?.map((v: Visit) => (
                <tr key={v.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{v.propertyTitle}</td>
                  <td className="px-4 py-3 text-gray-600">{v.clientName}</td>
                  <td className="px-4 py-3 text-gray-600">{v.visitDate}</td>
                  <td className="px-4 py-3 text-gray-600">{v.visitTime}</td>
                  <td className="px-4 py-3">
                    <select
                      value={v.status}
                      onChange={e => statusMutation.mutate({ id: v.id, status: e.target.value })}
                      className={`text-xs px-2 py-1 rounded-full font-medium border-0 cursor-pointer ${statusColors[v.status]}`}
                    >
                      {['SCHEDULED','COMPLETED','CANCELLED'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        if (window.confirm('Delete this visit?')) deleteMutation.mutate(v.id);
                      }}
                      className="text-red-600 hover:text-red-800 text-xs font-medium"
                    >
                      Delete
                    </button>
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
