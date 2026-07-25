# Decision Log — Compose Preflight MVP

Este archivo registra decisiones importantes tomadas durante el proyecto. Cada entrada debe incluir fecha, contexto, opciones consideradas y la decisión final con razonamiento.

---

## 2026-07-11 — Inicio del Proyecto

**Contexto**:
- Validación de un CLI tool para pre-flight checks en Docker Compose deployments.
- Objetivo: prevenir errores comunes antes de `docker-compose up`.
- Alcance MVP: análisis local, sin network calls, foco en .env, volúmenes, redes, versiones.

**Decisión**:
- ✅ **Proyecto activado como P0.5** (prioridad media-alta, en fase de discovery).
- Se entra en **fase de discovery** de 14 días para validar demanda mediante checklist sin código.
- Se asignan recursos: 1 persona (founder) para investigación y validación.

**Razonamiento**:
- Evidencia recopilada (`docs/evidence.md`) muestra problemas reales y recurrentes en comunidades.
- Necesidad de confirmar que usuarios pagan tiempo/comparten datos antes de construir.
- Enfoque en **seguridad local** y **no aceptación de secrets** como política crítica (`docs/security.md`).

**Alternativas descartadas**:
- Construir MVP inmediatamente (riesgo: construir algo que nadie use)
- Pivotear a SaaS/cloud service (contradice el valor de "local analysis" y security policy)

**Próximos pasos**:
1. Crear checklist y landing page (ver `docs/experiment.md`)
2. Lanzar en comunidades (r/docker, HN) en 2 días
3. Recolectar 30+ downloads, 10+ compose files, 3+ leads para greenlight

**Métrica de éxito del experimento**:
- Descargas ≥ 30
- Compose files reales ≥ 10
- Leads de auditoría ≥ 3

**Responsable**: Founder / Product Manager

---

*Fin de la entrada inicial*
*Última actualización: 2026-07-11*
---

## 2026-07-25 — El experimento no se ejecutó

**Contexto**:

La ventana de validación de 14 días (Jul 12 → Jul 26) cierra mañana. Antes de
tomar la decisión de build/abort, se auditó la evidencia real disponible:

- **GitHub Traffic API, del 11 al 24 de julio: 0 vistas, 0 únicos. Todos los días.**
- 0 stars, 0 forks. El único issue es el tracker de validación creado por
  nosotros mismos el Jul 12.
- 3 commits, todos del Jul 12. Nada después.
- `LAUNCH.md` contiene el texto de difusión terminado para r/selfhosted,
  r/docker y Hacker News, con opciones A/B de título y guía de horario.
  **Nunca se publicó.**

**Decisión**:

- ❌ **No se registra "abort por falta de demanda".** Sería falso. No hubo
  demanda porque no hubo lanzamiento, y registrar la lección equivocada
  envenena la siguiente decisión que cite esta entrada.
- ❌ **No se registra "build".** Construir sin señal anula el propósito de la
  puerta de validación.
- ✅ **Se registra: experimento no ejecutado.** La ventana se reinicia si se
  publica el material; si no se publica en una semana, se archiva el proyecto
  por falta de seguimiento — no por falta de demanda.

**Hallazgo adicional — `docs/evidence.md` no es evidencia**:

El documento (generado 2026-07-11) contiene afirmaciones cualitativas sin una
sola URL: *"miles de repositorios"*, *"docker/compose: 2000+ issues"*,
*"r/docker: ~30 posts/mes"*. Ninguna cita es verificable.

Esto importa de forma práctica: el post de r/selfhosted en `LAUNCH.md` abre
afirmando que *"compilé 25 patrones de fallo de 2000+ issues de GitHub"*. Si
alguien pide tres ejemplos, hoy no se pueden producir. **Reemplazar con 15–20
URLs reales antes de publicar.**

**Hallazgo adicional — el alcance cambió bajo nuestros pies**:

Ver `PRIOR-ART.md`. `anwen-labs/sentinel` (Rust, 70 reglas, mapeos
CWE/CIS/NIST/MITRE, SARIF, GitHub Action) se publicó el **5 de julio — una
semana antes de nuestra preparación de lanzamiento** — con un posicionamiento
casi idéntico, incluido *"tu configuración nunca sale de tu máquina"*. Junto a
`zavoloklom/docker-compose-linter` (290 stars), cubren ~60% del checklist: toda
la capa de seguridad.

**Consecuencia**: el CLI se reduce a la capa operativa que nadie cubre —
validación de variables `.env`, estrategia de backup de volúmenes,
healthchecks y orden de dependencias, rotación de logs. Implementado en
`preflight.js`. **No se reconstruye la capa de seguridad**: sería una versión
peor de una herramienta que ya existe.

**Próximos pasos**:

1. Reescribir `docs/evidence.md` con fuentes citadas (4h)
2. Publicar el material de `LAUNCH.md` y reiniciar la ventana de 14 días
3. Mantener los criterios originales: 30+ vistas, 10+ compose files, 3+ leads

**Responsable**: Founder / Product Manager
