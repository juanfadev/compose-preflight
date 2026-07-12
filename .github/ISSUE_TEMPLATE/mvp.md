---
name: MVP Issue
about: Report a bug or request a feature for Compose Preflight MVP
title: "[MVP] "
labels: mvp, enhancement
assignees: ''
---

## Tipo de Issue

- [ ] **Bug**: Algo no funciona como se espera
- [ ] **Feature Request**: Nueva funcionalidad
- [ ] **Documentation**: Mejora o corrección en docs
- [ ] **Security**: Reporte de vulnerabilidad potencial

---

## Descripción

**Contexto claro y conciso de lo que pasa o qué necesitas.**

Si es un bug:
- ¿Qué esperabas que ocurriera?
- ¿Qué ocurrió realmente?
- Pasos para reproducir (comandos exactos, archivos de ejemplo)

Si es una feature:
- ¿Qué problema resuelve?
- ¿Cómo te gustaría que funcionara?
- Ejemplo de uso

---

## Comando y Entorno

**Comando ejecutado**:
```bash
compose-preflight [argumentos...]
```

**Resultado**:
```
[pega output aquí]
```

**Entorno**:
- **OS**: (ej. macOS 14.5, Ubuntu 24.04, Windows 11 WSL2)
- **Docker Engine**: (ej. Docker Desktop 4.30, Docker Engine 24.0.6)
- **Compose CLI**: `docker-compose` v1.29 / `docker compose` v2.27 / `docker-compose-plugin` ...
- **Compose Preflight version**: (si aplica)

---

## Archivos de Configuración (para bugs)

**docker-compose.yml** (minimal reproducible example):
```yaml
[pegar aquí]
```

**.env** (solo valores de ejemplo, sin secrets reales):
```bash
[pegar aquí]
```

**`.env.example`** (si aplica):
```bash
[pegar aquí]
```

**Nota**: Por favor sanitiza cualquier secreto real antes de compartir.

---

## Pasos para Reproducir

1. `compose-preflight --file docker-compose.yml ...`
2. ...
3. ...

**Resultado esperado**: ...
**Resultado actual**: ...

---

## Solución Propuesta (para features)

Describe cómo debería funcionar la nueva feature:

**Ejemplo**:
```bash
compose-preflight --check-security --report json
```

Salida esperada:
```json
{
  "issues": [...],
  "score": 8
}
```

---

## Workarounds

¿Encontraste alguna forma de evitar el problema temporalmente?
...

---

## Información Adicional

- **Logs con `--debug`** (si aplica): [opcional, pegar]
- **Related issues**: #123, #456
- **¿Has revisado la documentación?** Sí / No — Enlace: ...

---

## Checklist de Reporte

- [ ] He leído la política de seguridad (`docs/security.md`) y no he incluido secrets reales
- [ ] He buscado issues similares antes de crear este
- [ ] Proporcioné un ejemplo reproducible (o describí claramente el contexto)
- [ ] Incluí versión de Docker y OS

---

*MVP Issue Template v1.0 — 2026-07-11*
*Compose Preflight — Bug reports and feature requests*