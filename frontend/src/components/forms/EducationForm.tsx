import React from 'react';
import { Education } from '../../types';
import AutocompleteInput from '../common/AutocompleteInput';
import { useAutocomplete } from '../../hooks/useAutocomplete';
import '../../styles/autocomplete.css';

interface EducationFormProps {
  education: Education;
  onChange: (education: Education) => void;
  onRemove: () => void;
  index: number;
}

const EducationForm: React.FC<EducationFormProps> = ({
  education,
  onChange,
  onRemove,
  index
}) => {
  const { data: autocompleteData, loading: autocompleteLoading } = useAutocomplete();

  const handleChange = (field: keyof Education, value: string | boolean | number | undefined) => {
    onChange({
      ...education,
      [field]: value
    });
  };

  return (
    <div className="education-form">
      <div className="form-header">
        <h4>Educación {index + 1}</h4>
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
          id={`institution-${index}`}
          label="Institución *"
          value={education.institution}
          onChange={(value) => handleChange('institution', value)}
          suggestions={autocompleteData.institutions}
          placeholder="Ej: Universidad Nacional, MIT, Harvard..."
          required
          disabled={autocompleteLoading}
        />
        
        <AutocompleteInput
          id={`degree-${index}`}
          label="Título *"
          value={education.degree}
          onChange={(value) => handleChange('degree', value)}
          suggestions={autocompleteData.degrees}
          placeholder="Ej: Licenciatura, Master, PhD..."
          required
          disabled={autocompleteLoading}
        />
      </div>

      <div className="form-row">
        <AutocompleteInput
          id={`fieldOfStudy-${index}`}
          label="Campo de Estudio"
          value={education.fieldOfStudy || ''}
          onChange={(value) => handleChange('fieldOfStudy', value)}
          suggestions={autocompleteData.fields}
          placeholder="Ej: Ingeniería de Software, Medicina, Derecho..."
          disabled={autocompleteLoading}
        />
        
        <div className="form-group">
          <label htmlFor={`gpa-${index}`}>GPA</label>
          <input
            id={`gpa-${index}`}
            type="number"
            step="0.01"
            min="0"
            max="5"
            value={education.gpa || ''}
            onChange={(e) => handleChange('gpa', parseFloat(e.target.value) || undefined)}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor={`startDate-${index}`}>Fecha de Inicio *</label>
          <input
            id={`startDate-${index}`}
            type="date"
            value={education.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor={`endDate-${index}`}>Fecha de Fin</label>
          <input
            id={`endDate-${index}`}
            type="date"
            value={education.endDate || ''}
            onChange={(e) => handleChange('endDate', e.target.value)}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor={`description-edu-${index}`}>Descripción</label>
        <textarea
          id={`description-edu-${index}`}
          value={education.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
          placeholder="Descripción adicional del programa de estudios..."
        />
      </div>
    </div>
  );
};

export default EducationForm;
