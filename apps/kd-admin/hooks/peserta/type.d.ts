import { PipelineStep, PipelineHistoryEntry } from '../../types/pipeline';
import { Country, DocumentStatus } from '../../types/common';

export type TParticipant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: 'laki-laki' | 'perempuan';
  birthDate: string;
  address: string;
  stage: PipelineStep;
  stageLabel: string;
  country: Country;
  paket: string;
  registeredAt: string;
  avatar?: string;
  documents: TParticipantDocument[];
  pipelineHistory: PipelineHistoryEntry[];
  status: 'active' | 'inactive' | 'suspended';
};

export type TParticipantDocument = {
  id: string;
  type: 'paspor' | 'ijazah' | 'sertifikat-bahasa' | 'skck' | 'surat-sehat' | 'cv' | 'foto';
  fileName: string;
  fileUrl: string;
  status: DocumentStatus;
  uploadedAt: string;
  reviewedBy?: string;
  notes?: string;
};

export type TParticipantFilters = {
  search?: string;
  stage?: PipelineStep;
  country?: Country;
  paket?: string;
  status?: 'active' | 'inactive' | 'suspended';
  page?: number;
  limit?: number;
};
