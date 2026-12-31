# legends-ai-agents

Agentes de OpenCode que investigan, escriben y revisan guiones de leyendas urbanas del Perú, en partes de 65 a 90 segundos.

## Uso

Requiere OpenCode y Node.js. Abre `opencode` en la raíz, elige un modelo y ejecuta:

    /nueva-serie el Tunche, selva

El flujo es investigador → guionista → revisor, y se detiene para que apruebes el guion. Los resultados quedan en `series/<id>/`.

## Configuración

- Los agentes usan el modelo de la sesión. Para fijar otro, agrega `model: proveedor/modelo` al agente en `.opencode/agents/`. Conviene que el revisor use uno distinto al guionista.
- El tono y el formato se cambian en `contexto/`.
- Si OpenCode V1 no ofrece búsqueda web, inícialo con `OPENCODE_ENABLE_EXA=1`.

## Estado

Escritas las fases 0 a 3 del [roadmap](docs/roadmap.md); falta la primera ejecución con un modelo real. Producción, feedback y orquestación programada esperan a la validación manual de 5 series.
