import { Candidate, Education, Experience, Document, Stats, ApiResponse } from '../types';

const API_BASE_URL = 'http://localhost:3010/api';

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      return { 
        error: error instanceof Error ? error.message : 'Error desconocido' 
      };
    }
  }

  // ========== CANDIDATOS ==========
  
  // Obtener todos los candidatos
  async getCandidates(): Promise<ApiResponse<Candidate[]>> {
    return this.request<Candidate[]>('/candidates');
  }

  // Obtener un candidato específico
  async getCandidate(id: number): Promise<ApiResponse<Candidate>> {
    return this.request<Candidate>(`/candidates/${id}`);
  }

  // Crear un nuevo candidato
  async createCandidate(candidate: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Candidate>> {
    return this.request<Candidate>('/candidates', {
      method: 'POST',
      body: JSON.stringify(candidate),
    });
  }

  // Actualizar un candidato
  async updateCandidate(id: number, candidate: Partial<Candidate>): Promise<ApiResponse<Candidate>> {
    return this.request<Candidate>(`/candidates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(candidate),
    });
  }

  // Eliminar un candidato
  async deleteCandidate(id: number): Promise<ApiResponse<void>> {
    return this.request<void>(`/candidates/${id}`, {
      method: 'DELETE',
    });
  }

  // ========== EDUCACIÓN ==========

  // Crear educación
  async createEducation(education: Omit<Education, 'id' | 'createdAt'>): Promise<ApiResponse<Education>> {
    return this.request<Education>('/education', {
      method: 'POST',
      body: JSON.stringify(education),
    });
  }

  // Obtener educación por candidato
  async getEducationByCandidate(candidateId: number): Promise<ApiResponse<Education[]>> {
    return this.request<Education[]>(`/education/candidate/${candidateId}`);
  }

  // Actualizar educación
  async updateEducation(id: number, education: Partial<Education>): Promise<ApiResponse<Education>> {
    return this.request<Education>(`/education/${id}`, {
      method: 'PUT',
      body: JSON.stringify(education),
    });
  }

  // Eliminar educación
  async deleteEducation(id: number): Promise<ApiResponse<void>> {
    return this.request<void>(`/education/${id}`, {
      method: 'DELETE',
    });
  }

  // Obtener instituciones únicas para autocompletado
  async getEducationInstitutions(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/education/institutions');
  }

  // Obtener títulos únicos para autocompletado
  async getEducationDegrees(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/education/degrees');
  }

  // Obtener campos de estudio únicos para autocompletado
  async getEducationFields(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/education/fields');
  }

  // ========== EXPERIENCIA ==========

  // Crear experiencia
  async createExperience(experience: Omit<Experience, 'id' | 'createdAt'>): Promise<ApiResponse<Experience>> {
    return this.request<Experience>('/experience', {
      method: 'POST',
      body: JSON.stringify(experience),
    });
  }

  // Obtener experiencia por candidato
  async getExperienceByCandidate(candidateId: number): Promise<ApiResponse<Experience[]>> {
    return this.request<Experience[]>(`/experience/candidate/${candidateId}`);
  }

  // Actualizar experiencia
  async updateExperience(id: number, experience: Partial<Experience>): Promise<ApiResponse<Experience>> {
    return this.request<Experience>(`/experience/${id}`, {
      method: 'PUT',
      body: JSON.stringify(experience),
    });
  }

  // Eliminar experiencia
  async deleteExperience(id: number): Promise<ApiResponse<void>> {
    return this.request<void>(`/experience/${id}`, {
      method: 'DELETE',
    });
  }

  // Obtener empresas únicas para autocompletado
  async getExperienceCompanies(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/experience/companies');
  }

  // Obtener cargos únicos para autocompletado
  async getExperiencePositions(): Promise<ApiResponse<string[]>> {
    return this.request<string[]>('/experience/positions');
  }

  // ========== DOCUMENTOS ==========

  // Crear documento
  async createDocument(document: Omit<Document, 'id' | 'uploadedAt'>): Promise<ApiResponse<Document>> {
    return this.request<Document>('/documents', {
      method: 'POST',
      body: JSON.stringify(document),
    });
  }

  // Obtener documentos por candidato
  async getDocumentsByCandidate(candidateId: number): Promise<ApiResponse<Document[]>> {
    return this.request<Document[]>(`/documents/candidate/${candidateId}`);
  }

  // Obtener un documento específico
  async getDocument(id: number): Promise<ApiResponse<Document>> {
    return this.request<Document>(`/documents/${id}`);
  }

  // Actualizar documento
  async updateDocument(id: number, document: Partial<Document>): Promise<ApiResponse<Document>> {
    return this.request<Document>(`/documents/${id}`, {
      method: 'PUT',
      body: JSON.stringify(document),
    });
  }

  // Eliminar documento
  async deleteDocument(id: number): Promise<ApiResponse<void>> {
    return this.request<void>(`/documents/${id}`, {
      method: 'DELETE',
    });
  }

  // ========== ESTADÍSTICAS ==========

  // Obtener estadísticas
  async getStats(): Promise<ApiResponse<Stats>> {
    return this.request<Stats>('/stats');
  }
}

export const apiService = new ApiService();
