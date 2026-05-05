import { api } from '@/config/api/apiConfig';
import {
  TVisaType,
  TVisaApplication,
  TVisaStats,
  TVisaFilters,
  TVisaTypeForm,
} from './type';

export const getVisaTypes = async (): Promise<TVisaType[]> => {
  const res = await api.get('/admin/visa/types');
  return res.data.data;
};

export const getVisaTypeById = async (id: string): Promise<TVisaType | null> => {
  const res = await api.get(`/admin/visa/types/${id}`);
  return res.data.data ?? null;
};

export const createVisaType = async (data: TVisaTypeForm): Promise<TVisaType> => {
  const res = await api.post('/admin/visa/types', data);
  return res.data.data;
};

export const updateVisaType = async (id: string, data: Partial<TVisaTypeForm>): Promise<TVisaType> => {
  const res = await api.put(`/admin/visa/types/${id}`, data);
  return res.data.data;
};

export const deleteVisaType = async (id: string): Promise<void> => {
  await api.delete(`/admin/visa/types/${id}`);
};

export const getVisaApplications = async (filters?: TVisaFilters): Promise<{ data: TVisaApplication[]; total: number }> => {
  const res = await api.get('/admin/visa', { params: filters });
  const { data, meta } = res.data;
  return { data: data ?? [], total: meta?.total ?? 0 };
};

export const getVisaApplicationById = async (id: string): Promise<TVisaApplication | null> => {
  const res = await api.get(`/admin/visa/${id}`);
  return res.data.data ?? null;
};

export const updateApplicationStatus = async (
  id: string,
  status: 'pending' | 'in-process' | 'approved' | 'rejected',
  notes?: string
): Promise<TVisaApplication> => {
  const res = await api.put(`/admin/visa/${id}`, { status, notes });
  return res.data.data;
};

export const updateDocumentStatus = async (
  applicationId: string,
  documentId: string,
  status: 'pending' | 'approved' | 'rejected',
  notes?: string
): Promise<TVisaApplication> => {
  const res = await api.put(`/admin/visa/${applicationId}/dokumen/${documentId}`, { status, notes });
  return res.data.data;
};

export const getVisaStats = async (): Promise<TVisaStats> => {
  const res = await api.get('/admin/visa/stats');
  return res.data.data;
};
