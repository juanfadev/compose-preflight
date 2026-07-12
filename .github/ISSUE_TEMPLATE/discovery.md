---
name: Discovery Feedback
about: Feedback from the Compose Preflight discovery/experiment phase
title: "[DISCOVERY] "
labels: discovery, experiment
assignees: ''
---

## Descripción

Por favor completa esta plantilla para ayudarnos a validar la necesidad de un pre-flight checker para Docker Compose.

## Checklist Descargada

- [ ] Sí, descargué la checklist
- [ ] No, pero me interesa

## Mi Experiencia con Docker Compose

**¿Cuánto tiempo llevas usando Docker Compose?**
- Menos de 6 meses
- 6 meses - 2 años
- 2 - 5 años
- Más de 5 años

**¿En qué entornos trabajas principalmente?** (selecciona todos los que apliquen)
- [ ] Desarrollo local
- [ ] Staging/QA
- [ ] Producción (personal)
- [ ] Producción (empresa/equipo)
- [ ] Múltiples clientes/tenant

## Último Problema Encontrado

**¿Cuál fue el último error que tuviste al ejecutar `docker-compose up` o similar?**
(Describe el mensaje de error y contexto)

**¿Cuánto tiempo te tomó resolverlo?**
- Menos de 5 minutos
- 5-30 minutos
- 1-2 horas
- Más de 2 horas

**¿Qué consecuencias tuvo?** (ej. downtime, pérdida de datos, retraso en entrega)
...

## Gestión de Variables de Entorno

**¿Cómo manejas los archivos `.env`?**
- Los tengo en Git (todos)
- Solo `.env.example` en Git, `.env` en .gitignore
- Uso gestor externo (Vault, AWS Secrets, etc.)
- No uso `.env` (injection via CI/CD)

**¿Alguna vez has tenido problemas por variables faltantes o mal formadas?**
- Sí, frecuentemente
- Ocasionalmente
- Raramente
- Nunca

## Backup de Volúmenes

**¿Usas volúmenes Docker persistente para datos?**
- Sí, para bases de datos (Postgres, MySQL, etc.)
- Sí, para aplicaciones stateful
- No, solo uso bind mounts efímeros
- No, mis datos no son persistentes

**¿Tienes una estrategia de backup automatizada?**
- Sí, cron + scripts
- Sí, herramienta específica
- No, manual/ocasional
- No, sin backups

## Valoración de la Checklist

**¿Encontraste problemas al completar la checklist?**
- Sí, varios (compartir detalles abajo)
- Algunos
- Ninguno (mi config ya estaba bien)
- No la completé todavía

**¿Qué secciones te parecieron más útiles?**
...

**¿Qué secciones te parecieron menos relevantes o faltaron?**
...

## ¿Una Herramienta Real?

**Si existiera un CLI que haga automáticamente estas comprobaciones:**
- **¿La usarías?** Sí / Probablemente sí / No seguro / Probablemente no
- **¿Qué precio consideras justo?** Gratuito / <$50 one-time / $5-10/mes / No pagaría
- **¿Qué特性 la harían imprescindible para ti?** (ej. integración CI/CD, custom rules)

## Compartir Compose File (Opcional)

**¿Estarías dispuesto a compartir un `docker-compose.yml` sanitizado para que analicemos?**
- Sí, adjunto (pero **sin secrets reales**)
- Sí, puedo enviar por email (ver debajo)
- No, es confidencial

**Si Sí, por favor sanitiza:**
- Reemplaza cualquier password, API key, token con valores dummy
- Cambia nombres de dominios/ips internos
- Mantén la estructura de servicios

## Contacto (Opcional)

Si quieres que revisemos manualmente tu compose file o recibir updates:

- **Email**: 
- **GitHub username**: 
- **¿Quieres unirte a lista de early adopters?** Sí / No

---

## Notas Adicionales

Cualquier comentario libre sobre la idea, la checklist, o el experimento:

...

---

*Issue template v1.0 — 2026-07-11*
*Compose Preflight Experiment — Discovery Phase*