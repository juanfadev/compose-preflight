---
name: Compose Validation
about: Manually analyze a docker-compose.yml file for pre-flight issues
title: "[VALIDATION] Analysis of compose file from user: @username"
labels: validation, manual-review
assignees: ''
---

## Información del Usuario

- **Usuario de GitHub**: @
- **Fecha de recepción**: YYYY-MM-DD
- **Enlace al repositorio (si aplica)**: 
- **Contexto del proyecto**: (ej. blog personal, e-commerce, app interna)

## Archivos Recibidos

- [x] `docker-compose.yml` recibido (adjunto o enlace)
- [ ] `.env` recibido (solo si el usuario lo compartió, **¡sanitizar!**)
- [ ] `.env.example` recibido

**Nota de sanitización**: Confirmar que no hay secrets reales antes de almacenar/analizar.

## Checklist de Análisis (Completar por el Analista)

### Variables de Entorno
- [ ] Todas las variables requeridas están definidas (buscar `${VAR}` sin definición)
- [ ] No hay secretos en texto claro en compose (contraseñas, tokens)
- [ ] Las variables con espacios escapados correctamente
- [ ] Archivos `.env` referenciados existen
- [ ] `.env.example` incluye todas las variables requeridas

### Volúmenes
- [ ] Todos los directorios de bind mounts existen en el host
- [ ] Named volumes definidas correctamente (o se crean automáticamente)
- [ ] Permisos de volúmenes apropiados (no root si la app corre como non-root)
- [ ] Backup strategy documentada o sugerida

### Redes
- [ ] Puertos expuestos son necesarios (evitar `0.0.0.0` para DBs si no es necesario)
- [ ] Redes definidas explícitamente (no default network si hay múltiples servicios)
- [ ] Servicios sensibles aislados en redes privadas
- [ ] No hay `network_mode: host` innecesario

### Recursos y Health
- [ ] límites de memoria/CPU definidos para servicios críticos
- [ ] `restart:` policy definida para servicios en producción
- [ ] `healthcheck:` presente para servicios stateful
- [ ] `depends_on:` usa condition (service_healthy) cuando es necesario

### Versiones y Compatibilidad
- [ ] Versión de Compose (`version:`) apropiada para el Docker Engine target
- [ ] Imágenes usan tags específicos (no `latest` en prod)
- [ ] No hay características experimentales sin documentar (`x-` extensions)

### Seguridad
- [ ] No hay `privileged: true` a menos que sea absolutamente necesario
- [ ] Secrets inyectados via Docker secrets o env_files (no en compose plano)
- [ ] Los usuarios/grupos en contenedores no son root si no se necesita
- [ ] No hay capabilities innecesarias añadidas

## Problemas Encontrados (Reporte)

**Críticos** (bloquean despliegue):
1. ...
2. ...

**Advertencias** (recomendaciones):
1. ...
2. ...

**Mejores prácticas sugeridas**:
1. ...
2. ...

## Resumen para el Usuario

**Puntuación de salud** (1-10): ___

**Comentario principal**:
(Enviar al usuario: 2-3 párrafos resumiendo lo bueno, lo malo, prioridades)

---

## Seguimiento

- [ ] Usuario notificado (email o issue comment)
- [ ] Respuesta recibida del usuario
- [ ] Lead interesado en herramienta real: Sí / No
- [ ] Testimonio obtenido: Sí / No (link)

## Metadatos (Interno)

- **Analista**: @
- **Tiempo de análisis**: ~ minutos
- **Complexity**: Baja / Media / Alta
- **Tipo de proyecto**: Desarrollo / Staging / Producción
- **Notas para producto**: (qué features pediría el usuario, qué problemas comunes vemos)

---

*Validation template v1.0 — 2026-07-11*
*Compose Preflight Experiment — Manual Analysis Pipeline*