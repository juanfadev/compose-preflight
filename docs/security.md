# Política de Seguridad — Compose Preflight

**ESTADO**: CRÍTICO — LEER ANTES DE USAR O CONTRIBUIR

Esta política define los principios de seguridad no negociables para Compose Preflight. Cualquier desviación requiere revisión explícita del maintainer.

---

## 1. Principio: Análisis 100% LOCAL

- **No** se realizan llamadas de red externas bajo ninguna circunstancia.
- Todas las inspecciones a `docker-compose.yml`, `.env`, `.env.example` ocurren en el filesystem local.
- El tool **no** contacta APIs externas, registros de Docker Hub, o servicios en la nube.
- **Excepción**: Solo para verificar la existencia de un archivo vía `file://` URL scheme (local file system únicamente).

---

## 2. Aceptación de Archivos: SECRETOS PROHIBIDOS

### Lo que NO se acepta:
- ❌ Archivos `.env` reales con credenciales de producción
- ❌ Certificados TLS/SSL private keys
- ❌ JSON de service accounts (Google, AWS, Azure)
- ❌ Cualquier contenido que sea un secreto genuino

### Lo que SÍ se acepta:
- ✅ `.env.example` (valores de ejemplo como `POSTGRES_PASSWORD=changeme`)
- ✅ `docker-compose.yml` (sin secrets reales)
- ✅ Variables con valores dummy como `SECRET_KEY=supersecret123` (asumimos que son placeholders)
- ✅ Configuraciones de desarrollo

**Validación**: Si el tool detecta un patrón de secret real (ej. `AKIA...` de AWS, `ghp_...` de GitHub), debe abortar y advertir al usuario: "Posible secreto detectado. Por favor sanitiza."

---

## 3. Flujo de Ejecución Seguro

### Al inicio:
```bash
compose-preflight --file docker-compose.yml [--env .env]
```

**Comprobaciones**:
- [ ] Si `--env` apunta a un archivo que contiene secretos detectables, salir con código 2 y warning.
- [ ] Si `docker-compose.yml` tiene valores que parecen secrets (alta entropía, patrones conocidos), warning permitted pero continuar? **Decisión**: Continuar, solo warn. El usuario puede estar en desarrollo.

### Durante el análisis:
- Todo en memoria local.
- No escribir logs a archivos que puedan contener secrets (si se necesitan logs, sanitizar antes de escribir).
- Si se escribe un reporte de salida (`--output report.json`), aplicar sanitización automática: reemplazar valores que parecen secretos con `***REDACTED***`.

---

## 4. Comunicación y Datos

- **No** enviar datos del usuario a ningún servidor (no telemetry, no crash reports, no usage metrics).
- Si se requiere recopilar estadísticas anónimas, debe ser **opt-in explícito** (`--share-anonymous-stats`). Sin esta bandera, silencio total.
- Los comandos de ayuda (`--help`) y errores **no** deben incluir contenido de archivos del usuario (no stack traces con configs).

---

## 5. Manejo de Errores

- Los mensajes de error deben ser informativos pero **no deben filtrar el contenido de archivos**.
  - ❌ Mal: `"Error: La variable DATABASE_URL contiene 'postgres://user:password123@host/db' que no es válida"`
  - ✅ Bien: `"Error: La variable DATABASE_URL en el archivo .env no cumple con el formato esperado (postgres://usuario:contraseña@host/db). Verifique los caracteres especiales."`
- En caso de excepción inesperada, capturar y mostrar un mensaje genérico + `--debug` flag para logs internos (que también se sanitizan).

---

## 6. Política de Secrets en el Repositorio

- El repositorio público **NO** contendrá ejemplos con secrets reales.
- Tests unitarios usarán fixtures con valores fake (`SECRET=test123`, `PASSWORD=dummy`).
- Si accidentalmente se commit un secret, revocar inmediatamente y usar `git filter-branch` para purgar.

---

## 7. Responsabilidades del Usuario

El usuario es responsable de:
- No proveer secrets reales al tool.
- Sanitizar manualmente cualquier archivo antes de compartir en issues/community.
- Entender que aunque el tool es seguro, los archivos en su disco pueden contener secrets; el tool no borra nada sin confirmación.

---

## 8. Línea de Tiempo de la Política

- **v0.1 (MVP)**: Implementar análisis local estricto, detección básica de secret patterns, warning sin exfiltración.
- **v0.2**: Añadir `--sanitize-output` para reports automáticos.
- **v1.0**: Revisión de auditoría externa (?), considerar ISO 27001 si va a usarse en empresas.

---

## 9. Contacto y Reportes de Seguridad

Si encuentras una vulnerabilidad (ej. el tool accidentalmente sube datos a internet):
- **NO abras un issue público**.
- Envía un email a: security@composepreflight.local (fictional) o abre un issue privado en GitHub (si está disponible).

---

## 10. Cumplimiento

Cada release debe incluir este archivo `SECURITY.md`.
Cualquier contributor debe leer y aceptar esta política.
El CI/CD no ejecutará el tool sobre archivos con secrets detectados (scan previo).

---

*Política creada: 2026-07-11*
*Versión: 1.0-draft*
*Estado: Waiting for first implementation*