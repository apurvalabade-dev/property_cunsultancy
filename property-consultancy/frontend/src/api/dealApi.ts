import api from './axios';

export const dealApi = {
  getAll: (params?: object) => api.get('/deals', { params }),
  getById: (id: number) => api.get(`/deals/${id}`),
  create: (data: object) => api.post('/deals', data),
  updateStatus: (id: number, data: object) => api.patch(`/deals/${id}/status`, data),
  delete: (id: number) => api.delete(`/deals/${id}`),
};
