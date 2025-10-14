import React, { useState } from 'react';
import { CandidateFormData, DocumentType } from '../types';
import { apiService } from '../services/api';
import CandidateForm from '../components/forms/CandidateForm';

interface AddCandidateProps {
  onNavigate?: (page: string) => void;
}

const AddCandidate: React.FC<AddCandidateProps> = ({ onNavigate }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [progress, setProgress] = useState<string>('');

  const handleSubmit = async (candidateData: CandidateFormData) => {
    try {
      setLoading(true);
      setMessage(null);

      // 1. Crear el candidato primero
      setProgress('Creando candidato...');
      const candidateToSend = {
        firstName: candidateData.firstName,
        lastName: candidateData.lastName,
        email: candidateData.email,
        phone: candidateData.phone,
        address: candidateData.address
      };

      const candidateResponse = await apiService.createCandidate(candidateToSend);

      if (candidateResponse.error) {
        setMessage({
          type: 'error',
          text: `Error al crear el candidato: ${candidateResponse.error}`
        });
        return;
      }

      const candidateId = candidateResponse.data!.id!;
      let successCount = 0;
      let errorCount = 0;

      // 2. Crear registros de educación
      if (candidateData.education.length > 0) {
        setProgress('Guardando información de educación...');
      }
      for (const education of candidateData.education) {
        try {
          const educationToSend = {
            ...education,
            candidateId,
            startDate: education.startDate || undefined,
            endDate: education.endDate || undefined
          };
          
          const educationResponse = await apiService.createEducation(educationToSend);
          if (educationResponse.error) {
            console.error('Error al crear educación:', educationResponse.error);
            errorCount++;
          } else {
            successCount++;
          }
        } catch (error) {
          console.error('Error al crear educación:', error);
          errorCount++;
        }
      }

      // 3. Crear registros de experiencia
      if (candidateData.experience.length > 0) {
        setProgress('Guardando experiencia laboral...');
      }
      for (const experience of candidateData.experience) {
        try {
          const experienceToSend = {
            ...experience,
            candidateId,
            startDate: experience.startDate,
            endDate: experience.endDate || undefined
          };
          
          const experienceResponse = await apiService.createExperience(experienceToSend);
          if (experienceResponse.error) {
            console.error('Error al crear experiencia:', experienceResponse.error);
            errorCount++;
          } else {
            successCount++;
          }
        } catch (error) {
          console.error('Error al crear experiencia:', error);
          errorCount++;
        }
      }

      // 4. Crear registros de documentos (simulado - en producción necesitarías subir archivos)
      if (candidateData.documents.length > 0) {
        setProgress('Procesando documentos...');
      }
      for (const file of candidateData.documents) {
        try {
          const documentToSend = {
            fileName: file.name,
            originalName: file.name,
            filePath: `/uploads/${file.name}`, // En producción, esto vendría del upload
            fileSize: file.size,
            mimeType: file.type,
            documentType: DocumentType.CV,
            candidateId
          };
          
          const documentResponse = await apiService.createDocument(documentToSend);
          if (documentResponse.error) {
            console.error('Error al crear documento:', documentResponse.error);
            errorCount++;
          } else {
            successCount++;
          }
        } catch (error) {
          console.error('Error al crear documento:', error);
          errorCount++;
        }
      }

      // 5. Mostrar resultado final
      setProgress('');
      if (errorCount === 0) {
        setMessage({
          type: 'success',
          text: `✅ Candidato creado exitosamente con ${successCount} registros adicionales`
        });
      } else {
        setMessage({
          type: 'error',
          text: `⚠️ Candidato creado pero ${errorCount} registros fallaron. Revisa los logs para más detalles.`
        });
      }
      
      // Limpiar formulario después de 3 segundos
      setTimeout(() => {
        setMessage(null);
        onNavigate?.('dashboard');
      }, 3000);

    } catch (error) {
      setProgress('');
      setMessage({
        type: 'error',
        text: 'Error inesperado al crear el candidato'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('¿Estás seguro de que quieres cancelar? Se perderán los datos ingresados.')) {
      onNavigate?.('dashboard');
    }
  };

  return (
    <div className="add-candidate-page">
      <header className="page-header">
        <h1>Añadir Nuevo Candidato</h1>
        <p>Complete la información del candidato para añadirlo al sistema</p>
      </header>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {progress && (
        <div className="progress-message">
          {progress}
        </div>
      )}

      <div className="form-container">
        <CandidateForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={loading}
        />
      </div>

      <div className="page-footer">
        <button 
          className="back-btn"
          onClick={() => onNavigate?.('dashboard')}
        >
          ← Volver al Dashboard
        </button>
      </div>
    </div>
  );
};

export default AddCandidate;
