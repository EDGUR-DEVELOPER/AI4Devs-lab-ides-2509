import React from 'react';
import { Experience } from '../../types';
import AutocompleteInput from '../common/AutocompleteInput';
import { useAutocomplete } from '../../hooks/useAutocomplete';
import '../../styles/autocomplete.css';

interface ExperienceFormProps {
  experience: Experience;
  onChange: (experience: Experience) => void;
  onRemove: () => void;
  index: number;
}

const ExperienceForm: React.FC<ExperienceFormProps> = ({
  experience,
  onChange,
  onRemove,
  index
}) => {
  const { data: autocompleteData, loading: autocompleteLoading } = useAutocomplete();

  const handleChange = (field: keyof Experience, value: string | boolean) => {
    onChange({
      ...experience,
      [field]: value
    });
  };

  return (
    <div className="experience-form">
      <div className="form-header">
        <h4>Experiencia Laboral {index + 1}</h4>
        <button 
          type="button" 
          onClick={onRemove}
          className="remove-btn"
        >
          Eliminar
        </button>
      </div>
      
      <div className="form-row">
        <AutocompleteInput
          id={`company-${index}`}
          label="Empresa *"
          value={experience.company}
          onChange={(value) => handleChange('company', value)}
          suggestions={autocompleteData.companies}
          placeholder="Ej: Google, Microsoft, Apple..."
          required
          disabled={autocompleteLoading}
        />
        
        <AutocompleteInput
          id={`position-${index}`}
          label="Cargo *"
          value={experience.position}
          onChange={(value) => handleChange('position', value)}
          suggestions={autocompleteData.positions}
          placeholder="Ej: Desarrollador Senior, Gerente de Proyecto..."
          required
          disabled={autocompleteLoading}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`startDate-exp-${index}`}>Fecha de Inicio *</label>
          <input
            id={`startDate-exp-${index}`}
            type="date"
            value={experience.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor={`endDate-exp-${index}`}>Fecha de Fin</label>
          <input
            id={`endDate-exp-${index}`}
            type="date"
            value={experience.endDate || ''}
            onChange={(e) => handleChange('endDate', e.target.value)}
            disabled={experience.isCurrentJob}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={experience.isCurrentJob || false}
              onChange={(e) => handleChange('isCurrentJob', e.target.checked)}
            />
            ¿Trabajo actual?
          </label>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor={`description-${index}`}>Descripción</label>
        <textarea
          id={`description-${index}`}
          value={experience.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
          placeholder="Descripción general del puesto..."
        />
      </div>

      <div className="form-group">
        <label htmlFor={`responsibilities-${index}`}>Responsabilidades</label>
        <textarea
          id={`responsibilities-${index}`}
          value={experience.responsibilities || ''}
          onChange={(e) => handleChange('responsibilities', e.target.value)}
          rows={4}
          placeholder="Lista las responsabilidades y logros principales..."
        />
      </div>
    </div>
  );
};

export default ExperienceForm;
