import api from './axios';

export const visitApi = {
  getAll: (params?: object) => api.get('/visits', { params }),
  getById: (id: number) => api.get(`/visits/${id}`),
  create: (data: object) => api.post('/visits', data),
  update: (id: number, data: object) => api.put(`/visits/${id}`, data),
  updateStatus: (id: number, data: object) => api.patch(`/visits/${id}/status`, data),
  delete: (id: number) => api.delete(`/visits/${id}`),
};
