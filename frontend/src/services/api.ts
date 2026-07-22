import axios from 'axios';

const API_BASE_URL = '/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (data: any) => api.post('/auth/login', data),
  signup: (data: any) => api.post('/auth/signup', data),
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }),
  resetPassword: (data: any) => api.post('/auth/reset-password', data),
  getMe: () => api.get('/auth/me'),
};

export const eventsAPI = {
  getAll: (params?: any) => api.get('/events', { params }),
  getOne: (id: number) => api.get(`/events/${id}`),
  create: (data: any) => api.post('/events', data),
  update: (id: number, data: any) => api.put(`/events/${id}`, data),
  duplicate: (id: number) => api.post(`/events/${id}/duplicate`),
  delete: (id: number) => api.delete(`/events/${id}`),
};

export const registrationsAPI = {
  getAll: (params?: any) => api.get('/registrations', { params }),
  register: (eventId: number, seatNumber?: string) => api.post('/registrations', { event_id: eventId, seat_number: seatNumber }),
  bulkImport: (eventId: number, emails: string[]) => api.post('/registrations/bulk-import', { event_id: eventId, emails }),
  cancel: (id: number) => api.delete(`/registrations/${id}`),
};

export const aiAPI = {
  getModels: () => api.get('/ai/models'),
  chat: (data: { prompt: string; model?: string; use_rag?: boolean }) => api.post('/ai/chat', data),
  generate: (data: { type: string; topic: string; details?: string }) => api.post('/ai/generate', data),
  getRagDocuments: () => api.get('/ai/rag/documents'),
  uploadRagDocument: (formData: FormData) => api.post('/ai/rag/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

export const attendanceAPI = {
  scanQR: (ticketCode: string, eventId: number) => api.post('/attendance/scan-qr', { ticket_code: ticketCode, event_id: eventId }),
  verifyFace: (eventId: number, userEmail: string) => api.post('/attendance/verify-face', null, { params: { event_id: eventId, user_email: userEmail } }),
};

export const certificatesAPI = {
  getUserCertificates: () => api.get('/certificates'),
  generate: (eventId: number, userId: number) => api.post('/certificates/generate', null, { params: { event_id: eventId, user_id: userId } }),
  verify: (code: string) => api.get(`/certificates/verify/${code}`),
};

export const venuesAPI = {
  getAll: () => api.get('/venues'),
  create: (data: any) => api.post('/venues', data),
  checkConflict: (venueId: number, start: string, end: string) => api.get('/venues/check-conflict', { params: { venue_id: venueId, start_time: start, end_time: end } }),
};

export const analyticsAPI = {
  getDashboardStats: () => api.get('/analytics/dashboard-stats'),
};

export const reportsAPI = {
  getExecutiveSummary: () => api.get('/reports/summary'),
  exportCSV: () => api.get('/reports/export/csv', { responseType: 'blob' }),
};

export const usersAPI = {
  getAll: (params?: any) => api.get('/users', { params }),
  updateProfile: (data: any) => api.put('/users/profile', null, { params: data }),
  updateRole: (userId: number, role: string) => api.put(`/users/${userId}/role`, null, { params: { new_role: role } }),
};

export const settingsAPI = {
  getAuditLogs: () => api.get('/settings/audit-logs'),
  triggerBackup: () => api.post('/settings/backup'),
};
