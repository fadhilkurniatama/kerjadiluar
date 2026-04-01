import { MOCK_PEMBEKALAN, MOCK_PEMBEKALAN_PROGRESS } from './constant';
import {
  TPembekalan,
  TPembekalanDetail,
  TPembekalanForm,
  TPembekalanProgress,
} from './type.d';

export async function getPembekalan(): Promise<TPembekalan[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...MOCK_PEMBEKALAN]);
    }, 500);
  });
}

export async function getPembekalanById(
  id: string
): Promise<TPembekalanDetail | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = MOCK_PEMBEKALAN.find((p) => p.id === id);
      if (!found) {
        resolve(null);
        return;
      }
      const participants = MOCK_PEMBEKALAN_PROGRESS[id] || [];
      resolve({
        ...found,
        participants,
      });
    }, 500);
  });
}

export async function createPembekalan(
  data: TPembekalanForm
): Promise<TPembekalan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      const newPembekalan: TPembekalan = {
        id: `pbk-${Date.now()}`,
        title: data.title,
        description: data.description,
        modules: data.modules.map((m, idx) => ({
          id: `mod-${Date.now()}-${idx}`,
          ...m,
        })),
        status: data.status,
        createdAt: new Date().toISOString(),
      };
      console.log('Create pembekalan:', newPembekalan);
      resolve(newPembekalan);
    }, 500);
  });
}

export async function updatePembekalan(
  id: string,
  data: TPembekalanForm
): Promise<TPembekalan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      const updated: TPembekalan = {
        id,
        title: data.title,
        description: data.description,
        modules: data.modules.map((m, idx) => ({
          id: `mod-${Date.now()}-${idx}`,
          ...m,
        })),
        status: data.status,
        createdAt: new Date().toISOString(),
      };
      console.log('Update pembekalan:', id, updated);
      resolve(updated);
    }, 500);
  });
}

export async function deletePembekalan(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      console.log('Delete pembekalan:', id);
      resolve();
    }, 500);
  });
}

export async function getPembekalanProgress(
  pembekalanId: string
): Promise<TPembekalanProgress[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const progress = MOCK_PEMBEKALAN_PROGRESS[pembekalanId] || [];
      resolve(progress);
    }, 500);
  });
}
