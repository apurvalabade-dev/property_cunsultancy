import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inquiryApi } from '../../api/inquiryApi';

interface Inquiry {
  id: number;
  propertyId: number;
  propertyTitle: string;
  clientId: number;
  clientName: string;
  clientPhone: string;
  agentId: string;
  message: string;
  status: string;
  followUpDate: string;
  followUpNotes: string;
}

const emptyForm = {
  propertyId: '', clientId: '', agentId: '',
  message: '', followUpDate: '', followUpNotes: '',
};

const statusColors: Record<string, string> = {
  NEW: 'bg-blue-100 text-blue-700',
  FOLLOW_UP: 'bg-yellow-100 text-yellow-700',
  CLOSED: 'bg-gray-100 text-gray-600',
};

export default function InquiriesPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const { data, isLoading } = useQuery({
    queryKey: ['inquiries'],
    queryFn: () => inquiryApi.getAll({ page: 0, size: 20 }).then(r => r.data.data),
  });

  const createMutation = useMutation({
    mutationFn: (payload: object) => inquiryApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      setShowForm(false);
      setForm(emptyForm);
    },
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      inquiryApi.updateStatus(id, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['inquiries'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => inquiryApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['inquiries'] }),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      ...form,
      propertyId: parseInt(form.propertyId),
      clientId: parseInt(form.clientId),
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Inquiries</h2>
        <button
          onClick={() => { setShowForm(true); setForm(emptyForm); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
        >
          + Add Inquiry
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">New Inquiry</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            {([
              ['Property ID', 'propertyId', 'number'],
              ['Client ID', 'clientId', 'number'],
              ['Agent ID', 'agentId', 'text'],
              ['Follow Up Date', 'followUpDate', 'datetime-local'],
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Follow Up Notes</label>
              <textarea
                value={form.followUpNotes}
                onChange={e => setForm(f => ({ ...f, followUpNotes: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
              />
            </div>
            <div className="col-span-2 flex gap-3">
              <button type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 text-sm">
                Create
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
                {['Property','Client','Phone','Agent','Status','Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-gray-600 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data?.content?.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">
                    No inquiries yet.
                  </td>
                </tr>
              )}
              {data?.content?.map((i: Inquiry) => (
                <tr key={i.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{i.propertyTitle}</td>
                  <td className="px-4 py-3 text-gray-600">{i.clientName}</td>
                  <td className="px-4 py-3 text-gray-600">{i.clientPhone}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{i.agentId?.slice(0,8)}...</td>
                  <td className="px-4 py-3">
                    <select
                      value={i.status}
                      onChange={e => statusMutation.mutate({ id: i.id, status: e.target.value })}
                      className={`text-xs px-2 py-1 rounded-full font-medium border-0 cursor-pointer ${statusColors[i.status]}`}
                    >
                      {['NEW','FOLLOW_UP','CLOSED'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        if (window.confirm('Delete this inquiry?')) deleteMutation.mutate(i.id);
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
