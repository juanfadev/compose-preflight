# Plantilla de Entrevista: Compose Preflight

Esta plantilla estandariza las entrevistas con usuarios que trabajan con Docker Compose. El objetivo es recopilar datos cualitativos sobre sus flujos de trabajo, puntos de dolor y disposición a usar un verificador previo (pre-flight checker).

## Perfil del Entrevistado

- **Nombre**: (opcional)
- **Rol**: (ej. DevOps, Backend Developer, Freelancer, Team Lead)
- **Experiencia con Docker**: (< 1 año, 1-2 años, 2-5 años, >5 años)
- **Tamaño del equipo/empresa**: (personal, startup (1-10), pyme (11-100), empresa (>100))
- **Entornos que despliega**: (desarrollo local, staging, producción, múltiples clientes)

## Sección 1: Flujo de Trabajo con Docker Compose

1. **¿Cómo estructuras típicamente tus proyectos con Docker Compose?**
   - ¿Un solo `docker-compose.yml` o múltiples?
   - ¿Usas `extends` o perfiles (`profiles:`) para entornos?
   - ¿Dónde guardas las variables de entorno (`.env`, `.env.local`, gestor externo)?

2. **¿Cuál es tu proceso desde desarrollo hasta producción?**
   - ¿Tests locales antes de commit?
   - ¿CI/CD? Si sí, qué herramienta y cómo interactúa con Compose?
   - ¿Cómo manejas diferencias entre entornos (dev/staging/prod)?

3. **¿Herramientas auxiliares que usas?**
   - ¿Makefile, Taskfile, scripts Bash?
   - ¿Gestión de secrets: Vault, Azure Key Vault, AWS Secrets Manager, none?
   - ¿Monitoreo: Prometheus, Grafana, logs centralized?

## Sección 2: Último Fallo con Compose

4. **¿Cuál fue el último error什 que encontraste al ejecutar `docker-compose up` o `docker compose up`?**
   - Describe el mensaje de error exacto.
   - ¿Cuánto tiempo te tomó diagnosticarlo?
   - ¿Fue un error de sintaxis, variables faltantes, conflictos de puertos, volúmenes, o algo más?

5. **¿Tuviste que detener el despliegue debido a ese error?**
   - Si fue en producción, ¿cuál fue el impacto? ( downtime, datos inconsistentes, etc.)
   - Si fue en desarrollo, ¿cómo afectó tu productividad?

6. **¿El error se replicaba en otros entornos?**
   - ¿Works on my machine? ¿Por qué crees que difería?

## Sección 3: Gestión de Variables de Entorno (.env)

7. **¿Cómo manejas los archivos `.env`?**
   - ¿Los versionas en Git? (Sí/No/Solo `.env.example`)
   - ¿Tienes un proceso para generar/actualizar `.env.example`?
   - ¿Cómo compartes valores por defecto con el equipo?

8. **¿Alguna vez has tenido problemas por:**
   - Variables faltantes en un nuevo entorno?
   - Variables con espacios o caracteres especiales no escapados?
   - Diferencias entre `docker-compose.yml` y variables definidas?

9. **¿Validas la existencia de variables requeridas antes de ejecutar Compose?**
   - Herramientas: scripts custom, linters, none?
   - Preferencia: ¿Te gustaría que esto se automatizara?

## Sección 4: Estrategia de Backup de Volúmenes

10. **¿Usas volúmenes Docker para datos persistentes?**
    - ¿Qué servicios? (Postgres, MySQL, Redis, Minio, etc.)
    - ¿Named volumes o bind mounts?

11. **¿Tienes una estrategia de backup?**
    - ¿Automática (cron, script) o manual?
    - ¿Dónde guardas los backups? (local, cloud, offsite)
    - ¿Con qué frecuencia?
    - ¿Has necesitado restaurar algún backup? Describe la experiencia.

12. **¿Alguna vez has perdido datos por:**
    - `docker-compose down -v` accidental?
    - Recrear volúmenes durante migraciones?
    - Falta de backups antes de actualizar imágenes?

## Sección 5: Pre-flight Checker (Problema/Solución)

13. **¿Conoces algún herramienta que valide `docker-compose.yml` antes de desplegar?**
    - Si sí, ¿cuál usas y qué te falta?
    - Si no, ¿por qué no la has buscado?

14. **Si existiera un CLI que verificara:**
    - Variables de entorno requeridas presentes
    - Compatibilidad de versiones de Compose
    - Existencia de directorios para bind mounts
    - Configuración de redes y puertos (exposición innecesaria)
    - Límites de recursos y restart policies
    - **¿Lo usarías en tu flujo diario?** (Escala 1-5, donde 5 = imprescindible)

15. **¿Qué precio/valor consideras justo para una herramienta así?**
    - Gratuito (open source)
    - Una vez ~$20-50
    - Suscripción mensual ~$5-10
    - No pagaría, preferiría DIY

## Sección 6: Compartir Archivos

16. **¿Estarías dispuesto a compartir un archivo `docker-compose.yml` sanitizado** (sin secrets reales) para que analicemos patrones comunes?
    - Sí, ahora mismo
    - Sí, después de sanitizarlo yo mismo
    - No, es confidencial
    - Depende del proyecto

17. **¿Permitirías que grabemos la entrevista para análisis posterior?**
    - Sí, sin problemas
    - Solo audio
    - No, prefiero notas escritas

---

## Guía para el Entrevistador

- **Duración**: 20-30 minutos
- **Tono**: Conversacional, no interrogatorio
- **Objetivo**: Entender frustraciones reales, no solo necesidades declaradas
- **Seguimiento**: Si mencionan un fallo específico, profundiza: "¿Qué pasó después? ¿Cómo lo solucionaste?"
- **Cierre**: Agradece y pregunta si quieren加入 una lista de early adopters para el producto

## Formato de Registro

```markdown
### Entrevista #ID — Fecha: YYYY-MM-DD

**Perfil**:
- Rol: ...
- Experiencia Docker: ...
- Entornos: ...

**Hallazgos clave**:
1. ...
2. ...

**Dolor principal**:
- ...

**Disposición a usar pre-flight**:
- Puntuación (1-5): ...
- Comentarios: ...

**Archivo compartido**:
- Sí/No
- Notas de sanitización: ...

**Quote memorable**:
> "..."
```

---

*Plantilla v1.0 — 2026-07-11*
*Uso: Interno, recopilación de insights para Compose Preflight MVP*