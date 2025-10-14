import React, { useState, useEffect } from 'react';
import { Stats, Candidate, Education, Experience, Document } from '../types';
import { apiService } from '../services/api';

interface DashboardProps {
  onNavigate?: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [candidatesLoading, setCandidatesLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadStats();
    loadCandidates();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const response = await apiService.getStats();
      
      if (response.error) {
        setError(response.error);
      } else if (response.data) {
        setStats(response.data);
      }
    } catch (err) {
      setError('Error al cargar las estadísticas');
    } finally {
      setLoading(false);
    }
  };

  const loadCandidates = async () => {
    try {
      setCandidatesLoading(true);
      const response = await apiService.getCandidates();
      
      if (response.data) {
        setCandidates(response.data);
      }
    } catch (err) {
      console.error('Error al cargar candidatos:', err);
    } finally {
      setCandidatesLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Cargando estadísticas...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={loadStats}>Reintentar</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Sistema ATS - Dashboard</h1>
        <p>Gestión de Candidatos y Procesos de Selección</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{stats?.totalCandidates || 0}</h3>
            <p>Total Candidatos</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎓</div>
          <div className="stat-content">
            <h3>{stats?.totalEducation || 0}</h3>
            <p>Registros de Educación</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-content">
            <h3>{stats?.totalExperience || 0}</h3>
            <p>Registros de Experiencia</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <h3>{stats?.totalDocuments || 0}</h3>
            <p>Documentos Subidos</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <button 
          className="primary-btn"
          onClick={() => onNavigate?.('add-candidate')}
        >
          + Añadir Nuevo Candidato
        </button>
      </div>

      <div className="recent-activity">
        <h2>Lista de Candidatos</h2>
        {candidatesLoading ? (
          <div className="loading">Cargando candidatos...</div>
        ) : candidates.length === 0 ? (
          <div className="no-candidates">
            <p>No hay candidatos registrados aún.</p>
          </div>
        ) : (
          <div className="candidates-list">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="candidate-card">
                <div className="candidate-header">
                  <h3>{candidate.firstName} {candidate.lastName}</h3>
                  <p className="candidate-email">{candidate.email}</p>
                  {candidate.phone && <p className="candidate-phone">📞 {candidate.phone}</p>}
                  {candidate.address && <p className="candidate-address">📍 {candidate.address}</p>}
                </div>
                
                <div className="candidate-details">
                  <div className="detail-section">
                    <h4>🎓 Educación ({candidate.education?.length || 0})</h4>
                    {candidate.education && candidate.education.length > 0 ? (
                      <ul className="education-list">
                        {candidate.education.map((edu) => (
                          <li key={edu.id} className="education-item">
                            <strong>{edu.institution}</strong> - {edu.degree}
                            {edu.fieldOfStudy && <span> ({edu.fieldOfStudy})</span>}
                            {edu.startDate && edu.endDate && (
                              <span className="dates"> - {edu.startDate} a {edu.endDate}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="no-data">Sin registros de educación</p>
                    )}
                  </div>

                  <div className="detail-section">
                    <h4>💼 Experiencia ({candidate.experience?.length || 0})</h4>
                    {candidate.experience && candidate.experience.length > 0 ? (
                      <ul className="experience-list">
                        {candidate.experience.map((exp) => (
                          <li key={exp.id} className="experience-item">
                            <strong>{exp.position}</strong> en {exp.company}
                            <span className="dates"> - {exp.startDate} {exp.endDate ? `a ${exp.endDate}` : '(actual)'}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="no-data">Sin registros de experiencia</p>
                    )}
                  </div>

                  <div className="detail-section">
                    <h4>📄 Documentos ({candidate.documents?.length || 0})</h4>
                    {candidate.documents && candidate.documents.length > 0 ? (
                      <ul className="documents-list">
                        {candidate.documents.map((doc) => (
                          <li key={doc.id} className="document-item">
                            📎 {doc.originalName} ({doc.documentType})
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="no-data">Sin documentos subidos</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
