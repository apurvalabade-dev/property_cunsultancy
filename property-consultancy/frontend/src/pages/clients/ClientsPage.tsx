import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientApi } from '../../api/clientApi';

interface Client {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  clientType: string;
  preferredCity: string;
  preferredPropertyType: string;
  budgetMin: number;
  budgetMax: number;
  notes: string;
  agentId: string;
}

const emptyForm = {
  firstName: '', lastName: '', email: '', phone: '',
  address: '', clientType: 'BUYER', preferredCity: '',
  preferredPropertyType: '', budgetMin: '', budgetMax: '',
  notes: '', agentId: '',
};

export default function ClientsPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Client | null>(null);
  const [form, setForm] = useState(emptyForm);

  const { data, isLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: () => clientApi.getAll({ page: 0, size: 20 }).then(r => r.data.data),
  });

  const createMutation = useMutation({
    mutationFn: (payload: object) => clientApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      setShowForm(false);
      setForm(emptyForm);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: object }) =>
      clientApi.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      setShowForm(false);
      setEditItem(null);
      setForm(emptyForm);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => clientApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] }),
  });

  const handleEdit = (c: Client) => {
    setEditItem(c);
    setForm({
      firstName: c.firstName, lastName: c.lastName,
      email: c.email, phone: c.phone, address: c.address,
      clientType: c.clientType, preferredCity: c.preferredCity,
      preferredPropertyType: c.preferredPropertyType,
      budgetMin: String(c.budgetMin), budgetMax: String(c.budgetMax),
      notes: c.notes, agentId: c.agentId,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      budgetMin: parseFloat(form.budgetMin),
      budgetMax: parseFloat(form.budgetMax),
    };
    if (editItem) {
      updateMutation.mutate({ id: editItem.id, payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Clients</h2>
        <button
          onClick={() => { setShowForm(true); setEditItem(null); setForm(emptyForm); }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
        >
          + Add Client
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            {editItem ? 'Edit Client' : 'Add Client'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            {([
              ['First Name', 'firstName', 'text'],
              ['Last Name', 'lastName', 'text'],
              ['Email', 'email', 'email'],
              ['Phone', 'phone', 'text'],
              ['Address', 'address', 'text'],
              ['Preferred City', 'preferredCity', 'text'],
              ['Preferred Property Type', 'preferredPropertyType', 'text'],
              ['Budget Min', 'budgetMin', 'number'],
              ['Budget Max', 'budgetMax', 'number'],
              ['Agent ID', 'agentId', 'text'],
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Client Type</label>
              <select
                value={form.clientType}
                onChange={e => setForm(f => ({ ...f, clientType: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="BUYER">BUYER</option>
                <option value="SELLER">SELLER</option>
              </select>
            </div>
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
                {editItem ? 'Update' : 'Create'}
              </button>
              <button type="button"
                onClick={() => { setShowForm(false); setEditItem(null); setForm(emptyForm); }}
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
                {['Name','Email','Phone','Type','City','Budget','Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-gray-600 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data?.content?.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-400">
                    No clients yet. Add one above.
                  </td>
                </tr>
              )}
              {data?.content?.map((c: Client) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {c.firstName} {c.lastName}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{c.email}</td>
                  <td className="px-4 py-3 text-gray-600">{c.phone}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      c.clientType === 'BUYER'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-purple-100 text-purple-700'
                    }`}>
                      {c.clientType}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{c.preferredCity}</td>
                  <td className="px-4 py-3 text-gray-600">
                    ₹{c.budgetMin?.toLocaleString()} - ₹{c.budgetMax?.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(c)}
                        className="text-blue-600 hover:text-blue-800 text-xs font-medium">
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this client?')) deleteMutation.mutate(c.id);
                        }}
                        className="text-red-600 hover:text-red-800 text-xs font-medium">
                        Delete
                      </button>
                    </div>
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
