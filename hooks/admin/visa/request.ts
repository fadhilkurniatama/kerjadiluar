import {
  TVisaType,
  TVisaApplication,
  TVisaStats,
  TVisaFilters,
  TVisaTypeForm,
} from './type';
import { MOCK_VISA_TYPES, MOCK_VISA_APPLICATIONS, MOCK_VISA_STATS } from './constant';

// Get all visa types
export const getVisaTypes = async (): Promise<TVisaType[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_VISA_TYPES);
    }, 500);
  });
};

// Get visa type by ID
export const getVisaTypeById = async (id: string): Promise<TVisaType | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const visaType = MOCK_VISA_TYPES.find((vt) => vt.id === id);
      resolve(visaType || null);
    }, 500);
  });
};

// Create visa type
export const createVisaType = async (data: TVisaTypeForm): Promise<TVisaType> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newVisaType: TVisaType = {
        id: `vt-${Date.now()}`,
        ...data,
      };
      resolve(newVisaType);
    }, 500);
  });
};

// Update visa type
export const updateVisaType = async (
  id: string,
  data: Partial<TVisaTypeForm>
): Promise<TVisaType> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const visaType = MOCK_VISA_TYPES.find((vt) => vt.id === id);
      if (visaType) {
        const updated = { ...visaType, ...data };
        resolve(updated);
      } else {
        throw new Error('Visa type not found');
      }
    }, 500);
  });
};

// Delete visa type
export const deleteVisaType = async (id: string): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 500);
  });
};

// Get visa applications with filters
export const getVisaApplications = async (
  filters?: TVisaFilters
): Promise<{ data: TVisaApplication[]; total: number }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_VISA_APPLICATIONS];

      // Apply filters
      if (filters?.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter(
          (app) =>
            app.participantName.toLowerCase().includes(search) ||
            app.participantEmail.toLowerCase().includes(search) ||
            app.visaTypeName.toLowerCase().includes(search)
        );
      }

      if (filters?.country) {
        filtered = filtered.filter((app) => app.country === filters.country);
      }

      if (filters?.status) {
        filtered = filtered.filter((app) => app.status === filters.status);
      }

      // Pagination
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;
      const paginated = filtered.slice(start, end);

      resolve({
        data: paginated,
        total: filtered.length,
      });
    }, 500);
  });
};

// Get visa application by ID
export const getVisaApplicationById = async (
  id: string
): Promise<TVisaApplication | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const application = MOCK_VISA_APPLICATIONS.find((app) => app.id === id);
      resolve(application || null);
    }, 500);
  });
};

// Update visa application status
export const updateApplicationStatus = async (
  id: string,
  status: 'pending' | 'in-process' | 'approved' | 'rejected',
  notes?: string
): Promise<TVisaApplication> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const application = MOCK_VISA_APPLICATIONS.find((app) => app.id === id);
      if (application) {
        const updated: TVisaApplication = {
          ...application,
          status,
          notes,
          reviewedBy: 'Admin Visa',
          reviewedAt: new Date().toISOString(),
        };
        resolve(updated);
      } else {
        throw new Error('Application not found');
      }
    }, 500);
  });
};

// Update document status
export const updateDocumentStatus = async (
  applicationId: string,
  documentId: string,
  status: 'pending' | 'approved' | 'rejected',
  notes?: string
): Promise<TVisaApplication> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const application = MOCK_VISA_APPLICATIONS.find((app) => app.id === applicationId);
      if (application) {
        const updatedDocuments = application.documents.map((doc) =>
          doc.id === documentId ? { ...doc, status, notes } : doc
        );
        const updated: TVisaApplication = {
          ...application,
          documents: updatedDocuments,
        };
        resolve(updated);
      } else {
        throw new Error('Application not found');
      }
    }, 500);
  });
};

// Get visa statistics
export const getVisaStats = async (): Promise<TVisaStats> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_VISA_STATS);
    }, 500);
  });
};
