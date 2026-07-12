# Experimento: Checklist Local sin Código (Validación de Demanda)

**Objetivo**: Validar que existe demanda real para un pre-flight checker de Docker Compose *antes* de escribir código.

**Hipótesis**: Si publicamos una checklist/guía detallada (sin implementación) y logramos:
- 30+ instalaciones/descargas del checklist
- 10+ repositorios reales analizados (usuarios comparten sus compose files sanitizados)
- 3+ leads que piden auditar sus configuraciones

...entonces hay suficiente señal para construir el MVP.

---

## Diseño del Experimento (14 días)

### Día 1-2: Preparación

**Materiales**:
1. Checklist en Markdown/PDF: "Pre-flight Checklist para Docker Compose" (20-30 items)
   - Cubre: variables de entorno, volúmenes, redes, security, version compatibility
2. Landing page simple (GitHub Pages o Carrd) con:
   - Descripción del problema (basado en `evidence.md`)
   - El checklist descargable
   - Formulario opcional: "Quiero que analicen mi compose file" (email + repo link)
3. Post en comunidades: r/docker, r/devops, Hacker News (show HN), Twitter/LinkedIn, Dev.to

**Contenido del Checklist**:
- [ ] El archivo `.env` existe en la raíz del proyecto
- [ ] Todas las variables requeridas por servicios están definidas (sin `null` o vacías)
- [ ] No hay secrets (contraseñas, API keys) en texto claro en `docker-compose.yml`
- [ ] Los volúmenes declarados tienen directorios base existentes en el host
- [ ] Los puertos expuestos están justificados (no exponer BD a 0.0.0.0 sin necesidad)
- [ ] La versión de Compose especificada es compatible con tu Docker Engine
- [ ] Cada servicio tiene `restart:` policy definida
- [ ] Límites de memoria/CPU configurados para servicios críticos
- [ ] Healthchecks definidos para servicios que corren en producción
- [ ] Redes aisladas para servicios que se comunican solo entre sí
- [ ] No hay `privileged: true` innecesario
- [ ] Los volumenes tienen backup strategy documentada
- [ ] Los logs de los servicios se envían a stdout/stderr (no a archivos sin rotación)
- [ ] Los imagenes usan tags específicos (no `latest` en prod)
- [ ] Los secrets se inyectan via Docker secrets o env_files, no en el compose plain
- [ ] Las dependencias entre servicios están ordenadas (`depends_on` + healthchecks)
- [ ] No hay conflictos de puertos entre servicios
- [ ] Los servicios que necesitan .env lo cargan correctamente (`env_file:` o herencia)
- [ ] Las credenciales de registro para imágenes privadas están configuradas
- [ ] El compose pasa `docker-compose config` sin errores

*(Extended checklist en el archivo descargable)*

### Día 3-4: Lanzamiento Inicial

**Acciones**:
- Publicar landing page y checklist
- Post 1: r/docker (título: "I built a Docker Compose pre-flight checklist (free, no code required)")
- Post 2: Hacker News (Show HN)
- Post 3: Twitter/X thread con screenshot del checklist
- Post 4: LinkedIn article (para audiencia profesional)
- Post 5: Dev.to post

**Métrica temprana** (Día 4): Si < 50 visitas al landing page, impulsar con pago de $20 en Reddit ads o Twitter promo.

### Día 5-10: Recolección y Engagement

**Actividades**:
- Monitorear submissions al formulario (email + compose files)
- Responder preguntas en comments de posts (rápido, amigable)
- Si alguien pregunta "is there a tool that does this automatically?" responder: "We are considering building one, that's why the checklist. Would you use it?"
- Publicar follow-up en comunidades: "Primeros 5 analysis de compose files reales (anónimos)" (blog post o hilo)

**Tácticas de incentivo**:
- Ofrecer análisis personalizado gratuito (por email) a los primeros 20 que compartan compose files
- Si alguien comparte, pedir testimonio: "¿Fue útil encontrar estos problemas antes de desplegar?"

### Día 11-12: Análisis de Resultados

**Datos a recolectar**:
1. **Tráfico**:
   - Unique visitors al landing page (Google Analytics simple)
   - Downloads del checklist (count vía GitHub release or Google Drive)
2. **Compromiso**:
   - Número de compose files recibidos (sanitizados)
   - Calidad de los compose files (¿son reales de producción o juguetes?)
   - Número de emails capturados (leads)
3. **Cualitativos**:
   - Themes de los comentarios (qué problemas encontraron en su checklist)
   - Preguntas frecuentes (ej. "¿existe como CLI?")

**Tabla de métricas**:

| Métrica                          | Target   | Actual |
|----------------------------------|----------|--------|
| Checklist downloads              | 30+      |        |
| Unique visitors                  | 100+     |        |
| Compose files shared             | 10       |        |
| Emails capturados (leads)        | 10       |        |
| Preguntas sobre herramienta real | 5+       |        |
| Testimonios positivos            | 3        |        |

### Día 13-14: Decisión

**Criterio de Éxito** (continuar con MVP):

✅ **Sí, construir MVP** si:
- **Descargas ≥ 30** y **Compose files ≥ 10** y **Leads ≥ 3** (3 de 3)
- O al menos 2 de 3 + **qualitative evidence** (ej. usuarios clamando por una herramienta real)

❌ **Abandonar o pivotar** si:
- Descargas < 20 (interés bajo)
- < 5 compose files reales compartidos (la gente no confía en compartir)
- Cero preguntas sobre una herramienta real (el checklist satisface la necesidad)

**Pivot posible**:
- Si la gente descarga pero no comparte, quizás el problema no es tan común (niche muy pequeño)
- Si mucha gente pide integración con CI/CD específico (GitHub Actions, GitLab CI), pivotear a ese ángulo

---

## Success Criteria Detallado

### 1. 30 Instalaciones/Descargas
- **Cómo medir**: GitHub Release downloads o tracking de enlace acortado (bit.ly)
- **Importancia**: Muestra interés Enough para justificar desarrollo
- **Nota**: 30 es modesto, suficiente para early signal

### 2. 10 Repositorios Analizados
- **Qué cuenta**: Un email con enlace a un repo real (GitHub, GitLab) cuyo `docker-compose.yml` podemos descargar y analizar *manualmente* usando la checklist
- **Exclusión**: Archivos de ejemplo/plantillas dummy
- **Inclusión**: Proyectos de producción moderate size (más de 1 servicio, variables reales)

### 3. 3 Audit Leads
- **Definición**: Usuarios que, después de recibir el analysis manual, responden: "Esto detectó X problema real, ¿puedes ayudarme a arreglarlo?" o "¿cuándo estará la herramienta?"
- **Muestra de willingness to pay/time to invest**

### Condición de Abandono

Abortar si:
- **Nice-to-have only**: Los comentarios indican que el checklist es "interesting but not essential" + métricas bajas
- **No comparte compose files**: Los usuarios tienenobjeciones de seguridad muy fuerte que impiden cualquier análisis (incluso sanitizado) => el mercado es demasiado risk-averse

---

## Comunicación y Próximos Pasos

**Si éxito**:
- Agradecer a participantes en un newsletter
- Anunciar que vamos a construir la herramienta (roadmap tentative)
- Ofrecer early access a los que compartieron compose files

**Si fracaso**:
- Publicar post-mortem: "Why a Docker Compose pre-flight checker might not be needed"
- Reutilizar la checklist como contenido para blog de DevOps (SEO value)

---

*Experimento diseñado: 2026-07-11*
*Responsable: Founder / Product Manager*
*Timeline: 14 días naturales*