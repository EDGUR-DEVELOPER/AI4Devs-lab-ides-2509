import React, { useState } from 'react';
import { Candidate, Education, Experience, CandidateFormData, DocumentType } from '../../types';
import EducationForm from './EducationForm';
import ExperienceForm from './ExperienceForm';
import { apiService } from '../../services/api';

interface CandidateFormProps {
  onSubmit: (candidate: CandidateFormData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const CandidateForm: React.FC<CandidateFormProps> = ({
  onSubmit,
  onCancel,
  loading = false
}) => {
  const [formData, setFormData] = useState<CandidateFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    education: [],
    experience: [],
    documents: []
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'El nombre es obligatorio';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'El apellido es obligatorio';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no tiene un formato válido';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'La dirección es obligatoria';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      await onSubmit(formData);
    }
  };

  const handleInputChange = (field: keyof CandidateFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const addEducation = () => {
    const newEducation: Education = {
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      gpa: undefined,
      description: '',
      candidateId: 0 // Se asignará cuando se cree el candidato
    };
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, newEducation]
    }));
  };

  const updateEducation = (index: number, education: Education) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => i === index ? education : edu)
    }));
  };

  const removeEducation = (index: number) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addExperience = () => {
    const newExperience: Experience = {
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      isCurrentJob: false,
      description: '',
      responsibilities: '',
      candidateId: 0 // Se asignará cuando se cree el candidato
    };
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, newExperience]
    }));
  };

  const updateExperience = (index: number, experience: Experience) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) => i === index ? experience : exp)
    }));
  };

  const removeExperience = (index: number) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({
      ...prev,
      documents: [...prev.documents, ...files]
    }));
  };

  const removeDocument = (index: number) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="candidate-form">
      <div className="form-section">
        <h3>Información Personal</h3>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">Nombre *</label>
            <input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className={errors.firstName ? 'error' : ''}
            />
            {errors.firstName && <span className="error-message">{errors.firstName}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="lastName">Apellido *</label>
            <input
              id="lastName"
              type="text"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className={errors.lastName ? 'error' : ''}
            />
            {errors.lastName && <span className="error-message">{errors.lastName}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">Teléfono *</label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={errors.phone ? 'error' : ''}
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="address">Dirección *</label>
          <textarea
            id="address"
            value={formData.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            className={errors.address ? 'error' : ''}
            rows={3}
          />
          {errors.address && <span className="error-message">{errors.address}</span>}
        </div>
      </div>

      <div className="form-section">
        <div className="section-header">
          <h3>Educación</h3>
          <button type="button" onClick={addEducation} className="add-btn">
            + Añadir Educación
          </button>
        </div>
        
        {formData.education.map((education, index) => (
          <EducationForm
            key={index}
            education={education}
            onChange={(edu) => updateEducation(index, edu)}
            onRemove={() => removeEducation(index)}
            index={index}
          />
        ))}
      </div>

      <div className="form-section">
        <div className="section-header">
          <h3>Experiencia Laboral</h3>
          <button type="button" onClick={addExperience} className="add-btn">
            + Añadir Experiencia
          </button>
        </div>
        
        {formData.experience.map((experience, index) => (
          <ExperienceForm
            key={index}
            experience={experience}
            onChange={(exp) => updateExperience(index, exp)}
            onRemove={() => removeExperience(index)}
            index={index}
          />
        ))}
      </div>

      <div className="form-section">
        <h3>Documentos</h3>
        
        <div className="form-group">
          <label htmlFor="documents">Subir CV (PDF, DOCX)</label>
          <input
            id="documents"
            type="file"
            multiple
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
          />
          <small>Formatos permitidos: PDF, DOC, DOCX</small>
        </div>

        {formData.documents.length > 0 && (
          <div className="documents-list">
            <h4>Archivos seleccionados:</h4>
            {formData.documents.map((file, index) => (
              <div key={index} className="document-item">
                <span>{file.name}</span>
                <button 
                  type="button" 
                  onClick={() => removeDocument(index)}
                  className="remove-btn"
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="cancel-btn">
          Cancelar
        </button>
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Guardando...' : 'Guardar Candidato'}
        </button>
      </div>
    </form>
  );
};

export default CandidateForm;
