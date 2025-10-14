# Entidad Candidato y Relaciones

## Modelos de Base de Datos

### 1. Candidate (Candidato)
**Tabla principal para almacenar información de candidatos**

| Campo | Tipo | Descripción | Restricciones |
|-------|------|-------------|---------------|
| id | Int | Identificador único | PK, Auto-increment |
| firstName | String | Nombre del candidato | Requerido |
| lastName | String | Apellido del candidato | Requerido |
| email | String | Correo electrónico | Único, Requerido |
| phone | String | Teléfono | Opcional |
| address | String | Dirección | Opcional |
| createdAt | DateTime | Fecha de creación | Auto-generado |
| updatedAt | DateTime | Fecha de actualización | Auto-actualizado |

### 2. Education (Educación)
**Tabla para almacenar información educativa de los candidatos**

| Campo | Tipo | Descripción | Restricciones |
|-------|------|-------------|---------------|
| id | Int | Identificador único | PK, Auto-increment |
| institution | String | Institución educativa | Requerido |
| degree | String | Título o grado obtenido | Requerido |
| fieldOfStudy | String | Campo de estudio | Opcional |
| startDate | DateTime | Fecha de inicio | Opcional |
| endDate | DateTime | Fecha de finalización | Opcional |
| gpa | Float | Promedio de calificaciones | Opcional |
| description | String | Descripción adicional | Opcional |
| candidateId | Int | ID del candidato | FK, Requerido |
| createdAt | DateTime | Fecha de creación | Auto-generado |

### 3. Experience (Experiencia Laboral)
**Tabla para almacenar experiencia laboral de los candidatos**

| Campo | Tipo | Descripción | Restricciones |
|-------|------|-------------|---------------|
| id | Int | Identificador único | PK, Auto-increment |
| company | String | Nombre de la empresa | Requerido |
| position | String | Posición o cargo | Requerido |
| startDate | DateTime | Fecha de inicio | Requerido |
| endDate | DateTime | Fecha de finalización | Opcional |
| isCurrentJob | Boolean | ¿Es trabajo actual? | Default: false |
| description | String | Descripción del trabajo | Opcional |
| responsibilities | String | Responsabilidades | Opcional |
| candidateId | Int | ID del candidato | FK, Requerido |
| createdAt | DateTime | Fecha de creación | Auto-generado |

### 4. Document (Documentos)
**Tabla para almacenar documentos asociados a candidatos**

| Campo | Tipo | Descripción | Restricciones |
|-------|------|-------------|---------------|
| id | Int | Identificador único | PK, Auto-increment |
| fileName | String | Nombre del archivo | Requerido |
| originalName | String | Nombre original del archivo | Requerido |
| filePath | String | Ruta del archivo | Requerido |
| fileSize | Int | Tamaño del archivo en bytes | Requerido |
| mimeType | String | Tipo MIME del archivo | Requerido |
| documentType | DocumentType | Tipo de documento | Default: CV |
| candidateId | Int | ID del candidato | FK, Requerido |
| uploadedAt | DateTime | Fecha de carga | Auto-generado |

### 5. DocumentType (Enum)
**Tipos de documentos soportados**
- `CV`: Currículum Vitae
- `COVER_LETTER`: Carta de presentación
- `CERTIFICATE`: Certificados
- `PORTFOLIO`: Portafolio
- `OTHER`: Otros documentos

## Relaciones

### Relaciones 1:N (Uno a Muchos)
- **Candidate → Education**: Un candidato puede tener múltiples registros educativos
- **Candidate → Experience**: Un candidato puede tener múltiples experiencias laborales
- **Candidate → Document**: Un candidato puede tener múltiples documentos

### Características de las Relaciones
- **Cascade Delete**: Cuando se elimina un candidato, se eliminan automáticamente todos sus registros relacionados
- **Integridad Referencial**: Los campos `candidateId` en las tablas relacionadas deben existir en la tabla `candidates`

## Funcionalidades Implementadas

✅ **Criterios de Aceptación Cumplidos:**
- Formulario de ingreso de datos con campos completos
- Validación de datos (email único, campos obligatorios)
- Carga de documentos con tipos específicos
- Manejo de educación y experiencia laboral múltiple
- Timestamps para auditoría
- Estructura escalable para futuras funcionalidades

## Comandos de Migración

```bash
# Crear migración
npx prisma migrate dev --name add-candidate-entities

# Aplicar migraciones
npx prisma migrate deploy

# Regenerar cliente
npx prisma generate
```

## Notas Técnicas

- **Base de Datos**: PostgreSQL
- **ORM**: Prisma v5.13.0
- **Migración Aplicada**: `20251014193933_add_candidate_entities`
- **Estado**: ✅ Implementado y migrado
