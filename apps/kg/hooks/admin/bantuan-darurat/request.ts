import {
  TEmergencyContact,
  TEmergencyReport,
  TEmergencyContactForm,
  TEmergencyFilters,
  TReportFilters,
  PaginatedResponse,
} from './type';
import { MOCK_EMERGENCY_CONTACTS, MOCK_EMERGENCY_REPORTS } from './constant';

export async function getEmergencyContacts(
  filters?: TEmergencyFilters
): Promise<PaginatedResponse<TEmergencyContact>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredData = [...MOCK_EMERGENCY_CONTACTS];

      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter(
          (item) =>
            item.name.toLowerCase().includes(searchLower) ||
            item.description.toLowerCase().includes(searchLower)
        );
      }

      if (filters?.type) {
        filteredData = filteredData.filter(
          (item) => item.type === filters.type
        );
      }

      if (filters?.status) {
        filteredData = filteredData.filter(
          (item) => item.status === filters.status
        );
      }

      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = filteredData.slice(startIndex, endIndex);

      resolve({
        data: paginatedData,
        total: filteredData.length,
        page,
        limit,
        totalPages: Math.ceil(filteredData.length / limit),
      });
    }, 500);
  });
}

export async function getEmergencyReports(
  filters?: TReportFilters
): Promise<PaginatedResponse<TEmergencyReport>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredData = [...MOCK_EMERGENCY_REPORTS];

      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter(
          (item) =>
            item.participantName.toLowerCase().includes(searchLower) ||
            item.description.toLowerCase().includes(searchLower)
        );
      }

      if (filters?.type) {
        filteredData = filteredData.filter(
          (item) => item.type === filters.type
        );
      }

      if (filters?.status) {
        filteredData = filteredData.filter(
          (item) => item.status === filters.status
        );
      }

      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = filteredData.slice(startIndex, endIndex);

      resolve({
        data: paginatedData,
        total: filteredData.length,
        page,
        limit,
        totalPages: Math.ceil(filteredData.length / limit),
      });
    }, 500);
  });
}

export async function getEmergencyReportById(
  id: string
): Promise<TEmergencyReport> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const report = MOCK_EMERGENCY_REPORTS.find((item) => item.id === id);
      if (!report) {
        reject(new Error('Laporan tidak ditemukan'));
        return;
      }
      resolve(report);
    }, 500);
  });
}

export async function createEmergencyContact(
  data: TEmergencyContactForm
): Promise<TEmergencyContact> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newContact: TEmergencyContact = {
        id: `ec-${Date.now()}`,
        ...data,
      };

      MOCK_EMERGENCY_CONTACTS.unshift(newContact);
      resolve(newContact);
    }, 500);
  });
}

export async function updateEmergencyContact(
  id: string,
  data: TEmergencyContactForm
): Promise<TEmergencyContact> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = MOCK_EMERGENCY_CONTACTS.findIndex((item) => item.id === id);
      if (index === -1) {
        reject(new Error('Kontak darurat tidak ditemukan'));
        return;
      }

      MOCK_EMERGENCY_CONTACTS[index] = {
        ...MOCK_EMERGENCY_CONTACTS[index],
        ...data,
      };

      resolve(MOCK_EMERGENCY_CONTACTS[index]);
    }, 500);
  });
}

export async function deleteEmergencyContact(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = MOCK_EMERGENCY_CONTACTS.findIndex((item) => item.id === id);
      if (index === -1) {
        reject(new Error('Kontak darurat tidak ditemukan'));
        return;
      }

      MOCK_EMERGENCY_CONTACTS.splice(index, 1);
      resolve();
    }, 500);
  });
}

export async function updateReportStatus(
  id: string,
  status: 'reported' | 'in-progress' | 'resolved',
  handlingNotes?: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = MOCK_EMERGENCY_REPORTS.findIndex((item) => item.id === id);
      if (index === -1) {
        reject(new Error('Laporan tidak ditemukan'));
        return;
      }

      MOCK_EMERGENCY_REPORTS[index].status = status;
      MOCK_EMERGENCY_REPORTS[index].handledBy = 'Admin Current';

      if (handlingNotes) {
        MOCK_EMERGENCY_REPORTS[index].handlingNotes = handlingNotes;
      }

      if (status === 'resolved') {
        MOCK_EMERGENCY_REPORTS[index].resolvedAt = new Date().toISOString();
      }

      resolve();
    }, 500);
  });
}
