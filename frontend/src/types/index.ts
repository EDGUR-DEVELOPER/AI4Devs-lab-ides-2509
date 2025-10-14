// Tipos para el sistema ATS
export interface Candidate {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education?: Education[];
  experience?: Experience[];
  documents?: Document[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Education {
  id?: number;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  gpa?: number;
  description?: string;
  candidateId: number;
  createdAt?: string;
}

export interface Experience {
  id?: number;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  isCurrentJob?: boolean;
  description?: string;
  responsibilities?: string;
  candidateId: number;
  createdAt?: string;
}

export interface Document {
  id?: number;
  fileName: string;
  originalName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  documentType: DocumentType;
  candidateId: number;
  uploadedAt?: string;
}

export enum DocumentType {
  CV = 'CV',
  COVER_LETTER = 'COVER_LETTER',
  CERTIFICATE = 'CERTIFICATE',
  PORTFOLIO = 'PORTFOLIO',
  OTHER = 'OTHER'
}

export interface Stats {
  totalCandidates: number;
  totalEducation: number;
  totalExperience: number;
  totalDocuments: number;
}

export interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: Education[];
  experience: Experience[];
  documents: File[];
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
