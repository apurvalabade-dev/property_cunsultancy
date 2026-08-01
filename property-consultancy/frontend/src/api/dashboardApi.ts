import api from './axios';

export const dashboardApi = {
  getAdminDashboard: () => api.get('/dashboard/admin'),
  getAgentDashboard: (agentId: string) =>
    api.get('/dashboard/agent', { params: { agentId } }),
};
