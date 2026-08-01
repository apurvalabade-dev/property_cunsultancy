import { useAuthStore } from '../../../store/authStore';

export default function CustomerProfilePage() {
  const { user } = useAuthStore();
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h2>
      <div className="bg-white rounded-xl shadow-sm p-8 max-w-lg">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {user?.firstName} {user?.lastName}
            </h3>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
              {user?.role}
            </span>
          </div>
        </div>
        <div className="space-y-4">
          {[
            { label: 'First Name', value: user?.firstName },
            { label: 'Last Name', value: user?.lastName },
            { label: 'Email', value: user?.email },
            { label: 'Role', value: user?.role },
          ].map(field => (
            <div key={field.label} className="flex justify-between py-3 border-b border-gray-100">
              <span className="text-gray-500 text-sm">{field.label}</span>
              <span className="text-gray-900 text-sm font-medium">{field.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
