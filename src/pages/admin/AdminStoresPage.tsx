import { Navbar } from '../../components/Navbar';
import { useStore } from '../../store/useStore';
import { formatDate } from '../../utils/date';
import type { StoreApprovalStatus } from '../../types';

export default function AdminStoresPage() {
  const [state, updateState] = useStore();

  const updateApproval = (storeId: string, status: StoreApprovalStatus) => {
    updateState(prev => ({
      ...prev,
      stores: prev.stores.map(s => s.id === storeId ? { ...s, approvalStatus: status } : s),
    }));
  };

  return (
    <div className="min-h-screen bg-bg-alt">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-text mb-6">Kirana Stores</h1>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-bg-alt border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-muted">Store</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden md:table-cell">Locality</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden sm:table-cell">Plan</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-muted hidden lg:table-cell">Renewal</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {state.stores.map(store => {
                  const owner = state.users.find(u => u.id === store.ownerId);
                  return (
                    <tr key={store.id} className="hover:bg-bg-alt/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-text">{store.name}</p>
                        <p className="text-xs text-muted">{owner?.name}</p>
                      </td>
                      <td className="px-4 py-3 text-muted hidden md:table-cell">{store.locality}</td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                          store.subscriptionPlan === 'Premium' ? 'bg-purple-100 text-purple-700' :
                          store.subscriptionPlan === 'Standard' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {store.subscriptionPlan}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                          store.approvalStatus === 'Approved' ? 'bg-green-100 text-green-700' :
                          store.approvalStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {store.approvalStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted hidden lg:table-cell">{formatDate(store.subscriptionRenewal)}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          {store.approvalStatus === 'Pending' && (
                            <>
                              <button
                                onClick={() => updateApproval(store.id, 'Approved')}
                                className="text-xs px-2 py-1 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 font-medium"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => updateApproval(store.id, 'Rejected')}
                                className="text-xs px-2 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-medium"
                              >
                                Reject
                              </button>
                            </>
                          )}
                          {store.approvalStatus === 'Approved' && (
                            <button
                              onClick={() => updateApproval(store.id, 'Rejected')}
                              className="text-xs px-2 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-medium"
                            >
                              Revoke
                            </button>
                          )}
                          {store.approvalStatus === 'Rejected' && (
                            <button
                              onClick={() => updateApproval(store.id, 'Approved')}
                              className="text-xs px-2 py-1 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 font-medium"
                            >
                              Approve
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
