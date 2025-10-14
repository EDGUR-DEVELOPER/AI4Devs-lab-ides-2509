## Prompts backend:
1. MOD ASK: Explicame que tecnologia utiliza este proyecto @Backend/
2. MOD ASK: Generame la Entidad y relacion del ticket que se tiene en @ticket.md 
3. MOD AGENT: Implementa estos cambios en @backend/

### Se abrio un nuevo chat y se implemento lo siguiente:
1. MOD ASK: Explicame que tecnologia utiliza este proyecto @frontend/
2. MOD ASK: Como experto de frontend dame un analisis para crear los interfaces que se necesita en el ticket @ticket.md con las rutas API del backend disponibles en @index.ts
 * Se identifico que hacia falta al backend la funcionalidad para la carga de documentos *
3. MOD AGENT: Generame el formulario.

### Se generaron errores en la aplicacion, por lo tanto nos enfocamos en correcion de errores:
1. MOD ASK: Se me genero el siguiente error en el proyecto: "Error de CORS en el navegador"
2. MOD AGENT: Implementa estos cambios. (Me estaba genarando muchas pruebas, hasta que visualice que me corrigio el problema detuve su ejecucion).

* Se implemento correctamente la aplicacion, pero se identifico que no creo el diseño esperado y faltaba la funcionalidad de ver el documento.

### Nuevo context para las correciones y agregar lo que hace falta para la aplicacion todo fue realizado en MOD AGENT.
1. Implementa en backend  las peticiones faltantes para registrar los estudios, educacion y documento en @backend/ archivo @index.ts 
2. Ahora que creaste estas nuevas rutas API, hay que implementarlo en el frontend @frontend/, conectando en el formulario de @CandidateForm.tsx
3. En el archivo de react @Dashboard.tsx de la carpeta @frontend elimina el boton "Ver Todos los Candidatos" y muestra la lista de candidatos con sus relaciones de estudios, esperiencias y documentos en el apartado donde se menciona "Aquí se mostrarán las actividades recientes del sistema".

### Nuevo context para agregar lo que hace falta en el ticket y no lo implemento en el primer intento.
1. En los formularios @EducationForm.tsx y @ExperienceForm.tsx integrar funcionalidades de autocompletado, basados en datos preexistentes en el sistema, utilizando las APIS GETS de /api/education/ y /api/experience. Genera lo que hace falta paso a paso hasta que te diga "ok" continuas, si digo "para" detienes tu proceso.