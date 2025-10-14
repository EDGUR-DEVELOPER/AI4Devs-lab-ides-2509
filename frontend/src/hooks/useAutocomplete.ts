import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export interface AutocompleteData {
  institutions: string[];
  degrees: string[];
  fields: string[];
  companies: string[];
  positions: string[];
}

export const useAutocomplete = () => {
  const [data, setData] = useState<AutocompleteData>({
    institutions: [],
    degrees: [],
    fields: [],
    companies: [],
    positions: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAutocompleteData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Obtener datos de educación
      const [institutionsRes, degreesRes, fieldsRes] = await Promise.all([
        apiService.getEducationInstitutions(),
        apiService.getEducationDegrees(),
        apiService.getEducationFields()
      ]);

      // Obtener datos de experiencia
      const [companiesRes, positionsRes] = await Promise.all([
        apiService.getExperienceCompanies(),
        apiService.getExperiencePositions()
      ]);

      // Verificar errores en las respuestas
      if (institutionsRes.error) throw new Error(institutionsRes.error);
      if (degreesRes.error) throw new Error(degreesRes.error);
      if (fieldsRes.error) throw new Error(fieldsRes.error);
      if (companiesRes.error) throw new Error(companiesRes.error);
      if (positionsRes.error) throw new Error(positionsRes.error);

      setData({
        institutions: institutionsRes.data || [],
        degrees: degreesRes.data || [],
        fields: fieldsRes.data || [],
        companies: companiesRes.data || [],
        positions: positionsRes.data || []
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar datos de autocompletado');
      console.error('Error fetching autocomplete data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAutocompleteData();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchAutocompleteData
  };
};
