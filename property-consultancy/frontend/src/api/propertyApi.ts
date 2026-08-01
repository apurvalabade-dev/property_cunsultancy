import api from './axios';

export const propertyApi = {
  getAll: (params?: object) => api.get('/properties', { params }),
  getById: (id: number) => api.get(`/properties/${id}`),
  create: (data: object) => api.post('/properties', data),
  update: (id: number, data: object) => api.put(`/properties/${id}`, data),
  delete: (id: number) => api.delete(`/properties/${id}`),
  updateStatus: (id: number, data: object) => api.patch(`/properties/${id}/status`, data),
  uploadImages: (id: number, files: FormData) =>
    api.post(`/properties/${id}/images`, files, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteImage: (propertyId: number, imageId: number) =>
    api.delete(`/properties/${propertyId}/images/${imageId}`),
};
