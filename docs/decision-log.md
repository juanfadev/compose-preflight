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