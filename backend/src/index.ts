import { Request, Response, NextFunction } from 'express';
import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();
const prisma = new PrismaClient();

export const app = express();
export default prisma;

const port = 3010;

// Configuración de CORS
app.use(cors({
  origin: 'http://localhost:3000', // URL del frontend
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para parsear JSON
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hola LTI! Sistema ATS con Prisma funcionando correctamente');
});

// Ruta de ejemplo para obtener todos los candidatos
app.get('/api/candidates', async (req, res) => {
  try {
    const candidates = await prisma.candidate.findMany({
      include: {
        education: true,
        experience: true,
        documents: true
      }
    });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener candidatos' });
  }
});

// Ruta para crear un candidato
app.post('/api/candidates', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, address } = req.body;
    
    const candidate = await prisma.candidate.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        address
      }
    });
    
    res.status(201).json(candidate);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear candidato' });
  }
});

// Ruta para obtener un candidato específico con todas sus relaciones
app.get('/api/candidates/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const candidate = await prisma.candidate.findUnique({
      where: { id: parseInt(id) },
      include: {
        education: true,
        experience: true,
        documents: true
      }
    });
    
    if (!candidate) {
      return res.status(404).json({ error: 'Candidato no encontrado' });
    }
    
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener candidato' });
  }
});

// Ruta para actualizar un candidato
app.put('/api/candidates/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, phone, address } = req.body;
    
    const candidate = await prisma.candidate.update({
      where: { id: parseInt(id) },
      data: {
        firstName,
        lastName,
        email,
        phone,
        address
      }
    });
    
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar candidato' });
  }
});

// Ruta para eliminar un candidato
app.delete('/api/candidates/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.candidate.delete({
      where: { id: parseInt(id) }
    });
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar candidato' });
  }
});

// Ruta para obtener estadísticas
app.get('/api/stats', async (req, res) => {
  try {
    const totalCandidates = await prisma.candidate.count();
    const totalEducation = await prisma.education.count();
    const totalExperience = await prisma.experience.count();
    const totalDocuments = await prisma.document.count();
    
    res.json({
      totalCandidates,
      totalEducation,
      totalExperience,
      totalDocuments
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
});

// ========== ENDPOINTS PARA EDUCACIÓN ==========

// Crear educación/estudios
app.post('/api/education', async (req, res) => {
  try {
    const { 
      institution, 
      degree, 
      fieldOfStudy, 
      startDate, 
      endDate, 
      gpa, 
      description, 
      candidateId 
    } = req.body;
    
    // Validar que el candidato existe
    const candidate = await prisma.candidate.findUnique({
      where: { id: candidateId }
    });
    
    if (!candidate) {
      return res.status(404).json({ error: 'Candidato no encontrado' });
    }
    
    const education = await prisma.education.create({
      data: {
        institution,
        degree,
        fieldOfStudy,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        gpa,
        description,
        candidateId
      }
    });
    
    res.status(201).json(education);
  } catch (error) {
    console.error('Error al crear educación:', error);
    res.status(500).json({ error: 'Error al crear registro de educación' });
  }
});

// Obtener educación por candidato
app.get('/api/education/candidate/:candidateId', async (req, res) => {
  try {
    const { candidateId } = req.params;
    
    const education = await prisma.education.findMany({
      where: { candidateId: parseInt(candidateId) },
      orderBy: { startDate: 'desc' }
    });
    
    res.json(education);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener educación del candidato' });
  }
});

// Actualizar educación
app.put('/api/education/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      institution, 
      degree, 
      fieldOfStudy, 
      startDate, 
      endDate, 
      gpa, 
      description 
    } = req.body;
    
    const education = await prisma.education.update({
      where: { id: parseInt(id) },
      data: {
        institution,
        degree,
        fieldOfStudy,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        gpa,
        description
      }
    });
    
    res.json(education);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar educación' });
  }
});

// Eliminar educación
app.delete('/api/education/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.education.delete({
      where: { id: parseInt(id) }
    });
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar educación' });
  }
});

// ========== ENDPOINTS PARA AUTOCOMPLETADO DE EDUCACIÓN ==========

// Obtener todas las instituciones únicas para autocompletado
app.get('/api/education/institutions', async (req, res) => {
  try {
    const institutions = await prisma.education.findMany({
      select: { institution: true },
      distinct: ['institution'],
      where: {
        institution: {
          not: ""
        }
      },
      orderBy: { institution: 'asc' }
    });
    
    const institutionNames = institutions
      .map(edu => edu.institution)
      .filter(Boolean);
    
    res.json(institutionNames);
  } catch (error) {
    console.error('Error al obtener instituciones:', error);
    res.status(500).json({ error: 'Error al obtener instituciones' });
  }
});

// Obtener todos los títulos únicos para autocompletado
app.get('/api/education/degrees', async (req, res) => {
  try {
    const degrees = await prisma.education.findMany({
      select: { degree: true },
      distinct: ['degree'],
      where: {
        degree: {
          not: ""
        }
      },
      orderBy: { degree: 'asc' }
    });
    
    const degreeNames = degrees
      .map(edu => edu.degree)
      .filter(Boolean);
    
    res.json(degreeNames);
  } catch (error) {
    console.error('Error al obtener títulos:', error);
    res.status(500).json({ error: 'Error al obtener títulos' });
  }
});

// Obtener todos los campos de estudio únicos para autocompletado
app.get('/api/education/fields', async (req, res) => {
  try {
    const fields = await prisma.education.findMany({
      select: { fieldOfStudy: true },
      distinct: ['fieldOfStudy'],
      where: {
        fieldOfStudy: {
          not: ""
        }
      },
      orderBy: { fieldOfStudy: 'asc' }
    });
    
    const fieldNames = fields
      .map(edu => edu.fieldOfStudy)
      .filter(Boolean);
    
    res.json(fieldNames);
  } catch (error) {
    console.error('Error al obtener campos de estudio:', error);
    res.status(500).json({ error: 'Error al obtener campos de estudio' });
  }
});

// ========== ENDPOINTS PARA EXPERIENCIA LABORAL ==========

// Crear experiencia laboral
app.post('/api/experience', async (req, res) => {
  try {
    const { 
      company, 
      position, 
      startDate, 
      endDate, 
      isCurrentJob, 
      description, 
      responsibilities, 
      candidateId 
    } = req.body;
    
    // Validar que el candidato existe
    const candidate = await prisma.candidate.findUnique({
      where: { id: candidateId }
    });
    
    if (!candidate) {
      return res.status(404).json({ error: 'Candidato no encontrado' });
    }
    
    const experience = await prisma.experience.create({
      data: {
        company,
        position,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        isCurrentJob: isCurrentJob || false,
        description,
        responsibilities,
        candidateId
      }
    });
    
    res.status(201).json(experience);
  } catch (error) {
    console.error('Error al crear experiencia:', error);
    res.status(500).json({ error: 'Error al crear registro de experiencia' });
  }
});

// Obtener experiencia por candidato
app.get('/api/experience/candidate/:candidateId', async (req, res) => {
  try {
    const { candidateId } = req.params;
    
    const experience = await prisma.experience.findMany({
      where: { candidateId: parseInt(candidateId) },
      orderBy: { startDate: 'desc' }
    });
    
    res.json(experience);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener experiencia del candidato' });
  }
});

// Actualizar experiencia
app.put('/api/experience/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      company, 
      position, 
      startDate, 
      endDate, 
      isCurrentJob, 
      description, 
      responsibilities 
    } = req.body;
    
    const experience = await prisma.experience.update({
      where: { id: parseInt(id) },
      data: {
        company,
        position,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        isCurrentJob: isCurrentJob || false,
        description,
        responsibilities
      }
    });
    
    res.json(experience);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar experiencia' });
  }
});

// Eliminar experiencia
app.delete('/api/experience/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.experience.delete({
      where: { id: parseInt(id) }
    });
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar experiencia' });
  }
});

// ========== ENDPOINTS PARA AUTOCOMPLETADO DE EXPERIENCIA ==========

// Obtener todas las empresas únicas para autocompletado
app.get('/api/experience/companies', async (req, res) => {
  try {
    const companies = await prisma.experience.findMany({
      select: { company: true },
      distinct: ['company'],
      where: {
        company: {
          not: ""
        }
      },
      orderBy: { company: 'asc' }
    });
    
    const companyNames = companies
      .map(exp => exp.company)
      .filter(Boolean);
    
    res.json(companyNames);
  } catch (error) {
    console.error('Error al obtener empresas:', error);
    res.status(500).json({ error: 'Error al obtener empresas' });
  }
});

// Obtener todos los cargos únicos para autocompletado
app.get('/api/experience/positions', async (req, res) => {
  try {
    const positions = await prisma.experience.findMany({
      select: { position: true },
      distinct: ['position'],
      where: {
        position: {
          not: ""
        }
      },
      orderBy: { position: 'asc' }
    });
    
    const positionNames = positions
      .map(exp => exp.position)
      .filter(Boolean);
    
    res.json(positionNames);
  } catch (error) {
    console.error('Error al obtener cargos:', error);
    res.status(500).json({ error: 'Error al obtener cargos' });
  }
});

// ========== ENDPOINTS PARA DOCUMENTOS ==========

// Crear documento
app.post('/api/documents', async (req, res) => {
  try {
    const { 
      fileName, 
      originalName, 
      filePath, 
      fileSize, 
      mimeType, 
      documentType, 
      candidateId 
    } = req.body;
    
    // Validar que el candidato existe
    const candidate = await prisma.candidate.findUnique({
      where: { id: candidateId }
    });
    
    if (!candidate) {
      return res.status(404).json({ error: 'Candidato no encontrado' });
    }
    
    const document = await prisma.document.create({
      data: {
        fileName,
        originalName,
        filePath,
        fileSize,
        mimeType,
        documentType: documentType || 'CV',
        candidateId
      }
    });
    
    res.status(201).json(document);
  } catch (error) {
    console.error('Error al crear documento:', error);
    res.status(500).json({ error: 'Error al crear registro de documento' });
  }
});

// Obtener documentos por candidato
app.get('/api/documents/candidate/:candidateId', async (req, res) => {
  try {
    const { candidateId } = req.params;
    
    const documents = await prisma.document.findMany({
      where: { candidateId: parseInt(candidateId) },
      orderBy: { uploadedAt: 'desc' }
    });
    
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener documentos del candidato' });
  }
});

// Obtener un documento específico
app.get('/api/documents/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const document = await prisma.document.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (!document) {
      return res.status(404).json({ error: 'Documento no encontrado' });
    }
    
    res.json(document);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener documento' });
  }
});

// Actualizar documento
app.put('/api/documents/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      fileName, 
      originalName, 
      filePath, 
      fileSize, 
      mimeType, 
      documentType 
    } = req.body;
    
    const document = await prisma.document.update({
      where: { id: parseInt(id) },
      data: {
        fileName,
        originalName,
        filePath,
        fileSize,
        mimeType,
        documentType
      }
    });
    
    res.json(document);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar documento' });
  }
});

// Eliminar documento
app.delete('/api/documents/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.document.delete({
      where: { id: parseInt(id) }
    });
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar documento' });
  }
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.type('text/plain'); 
  res.status(500).send('Something broke!');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
