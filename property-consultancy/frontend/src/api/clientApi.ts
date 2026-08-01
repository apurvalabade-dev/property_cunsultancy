import api from './axios';

export const clientApi = {
  getAll: (params?: object) => api.get('/clients', { params }),
  getById: (id: number) => api.get(`/clients/${id}`),
  create: (data: object) => api.post('/clients', data),
  update: (id: number, data: object) => api.put(`/clients/${id}`, data),
  delete: (id: number) => api.delete(`/clients/${id}`),
};
