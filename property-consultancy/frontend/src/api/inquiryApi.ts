import api from './axios';

export const inquiryApi = {
  getAll: (params?: object) => api.get('/inquiries', { params }),
  getById: (id: number) => api.get(`/inquiries/${id}`),
  create: (data: object) => api.post('/inquiries', data),
  updateStatus: (id: number, data: object) => api.patch(`/inquiries/${id}/status`, data),
  delete: (id: number) => api.delete(`/inquiries/${id}`),
  getByProperty: (propertyId: number) => api.get(`/inquiries/property/${propertyId}`),
  getByClient: (clientId: number) => api.get(`/inquiries/client/${clientId}`),
};
