# Roadmap: agentes para un canal de leyendas urbanas del Perú

Herramienta base: OpenCode (+ Zen o modelos gratuitos). Las herramientas de esta guía son gratuitas, salvo los tokens del modelo.

Regla general: no pasas a la siguiente fase hasta cumplir su criterio de salida.

---

## Fase 0: Base del proyecto (1–2 días)

Objetivo: preparar la estructura que todos los agentes van a leer y escribir.

```
leyendas-peru/
├── .opencode/agents/          # un .md por agente
├── contexto/
│   ├── estilo.md              # tono, narrador, palabras prohibidas, duración
│   ├── formato-partes.md      # estructura de cada parte (gancho, desarrollo, cliffhanger)
│   └── leyendas-usadas.md     # historial para no repetir
├── series/
│   └── 001-<leyenda>/
│       ├── ficha.md           # salida del investigador
│       ├── guion.md           # salida del guionista
│       ├── revision.md        # salida del revisor
│       ├── parte-1.mp4 ...    # salida de producción
│       └── metricas.csv       # entrada del feedback
└── scripts/                   # FFmpeg, TTS, subtítulos, orquestador
```

Entregables:
- `estilo.md`: narrador en primera o tercera persona, tono (inquietante, sin gore explícito), español peruano neutro y público objetivo.
- `formato-partes.md`: 3–4 partes de 65–90 s (unas 160–220 palabras narradas por parte).
- Métrica principal definida: % de espectadores que pasan de la parte 1 a la parte 2.

Criterio de salida: la estructura está creada y versionada en Git.

---

## Fase 1: Agente Investigador (2–3 días)

Tarea: elegir una leyenda peruana y documentarla. No escribe guion.

Entradas:
- `leyendas-usadas.md`
- Región o tema pedido (selva, sierra, costa, Lima colonial, etc.)

Salida (`ficha.md`):
- Nombre, región y origen (tradición oral o autor conocido)
- Versión base resumida y variantes
- Elementos clave (personajes, lugar, momento, objeto)
- Riesgo de derechos: bajo (folclore oral), medio (versión literaria conocida) o alto (creepypasta con autor). Si es alto, se descarta.
- Datos dudosos marcados como [VERIFICAR]

Archivo `.opencode/agents/investigador.md`:
```markdown
---
description: Investiga leyendas urbanas peruanas y genera una ficha. No escribe guiones.
mode: subagent
temperature: 0.3
permission:
  bash: deny
---
Eres investigador de folclore peruano.
1. Lee contexto/leyendas-usadas.md y no repitas ninguna.
2. Elige una leyenda de tradición oral de la región indicada.
3. Escribe series/<id>/ficha.md con el formato definido.
4. Marca con [VERIFICAR] cualquier dato del que no estés seguro.
5. Si la historia tiene un autor identificable, marca riesgo ALTO y propone otra.
```

Criterio de salida: 5 fichas útiles y ninguna con riesgo alto aprobada.

---

## Fase 2: Agente Guionista (3–5 días)

Tarea: escribir la historia con voz propia y dividirla en partes desde el inicio.

Entradas: `ficha.md`, `estilo.md`, `formato-partes.md`

Salida (`guion.md`), por cada parte:
- Primera frase (gancho, menos de 3 segundos)
- Texto narrado (160–220 palabras)
- Escenas: 5–8 descripciones visuales cortas para producción
- Cierre: cliffhanger que lleve a la siguiente parte (la última cierra la historia y pide seguir la cuenta)
- Texto del post y 3–5 hashtags

Reglas del prompt:
- Prohibido copiar frases de fuentes; se reescribe todo.
- La parte 2 en adelante empieza con un resumen de una frase para quien llega sin ver la anterior.
- Cada parte debe funcionar sola.

Criterio de salida: lees el guion en voz alta, cada parte dura 65–90 s y te deja con ganas de la siguiente.

---

## Fase 3: Agente Revisor (1–2 días)

Tarea: criticar, no reescribir. Debe usar otro modelo o, como mínimo, otro prompt.

Entradas: `guion.md`, `estilo.md`, `ficha.md`

Salida (`revision.md`):
- Veredicto: APROBADO / CORREGIR
- Lista de problemas: gancho débil, parte sin cliffhanger, duración fuera de rango, incoherencias, datos [VERIFICAR] usados como hechos, frases genéricas de IA
- Conteo de palabras por parte

Configuración: permisos de solo lectura, salvo para escribir `revision.md`.

Criterio de salida: el revisor detecta errores que tú también ves. Si aprueba todo siempre, el prompt está mal.

---

## Punto de control: validación manual (2–3 semanas)

No construyas producción todavía.

1. Genera 5 series con investigador → guionista → revisor.
2. Apruebas tú cada guion.
3. Edita a mano con herramientas gratuitas (CapCut o similar, voz propia o TTS gratuito).
4. Publica en TikTok e Instagram.
5. Anota en `metricas.csv`: vistas por parte, retención media, % que pasa de la parte 1 a la 2, seguidores ganados.

Decisión:
- Si la continuidad entre partes es aceptable y crecen los seguidores, pasa a la Fase 4.
- Si no, ajusta estilo, ganchos y duración. Automatizar el video no arregla un guion flojo.

---

## Fase 4: Agente de Producción (1–2 semanas)

Tarea: convertir el guion aprobado en un MP4 vertical por parte. El agente no inventa código cada vez: rellena plantillas y ejecuta scripts.

Piezas (gratuitas):
| Paso | Herramienta sugerida |
|---|---|
| Voz | edge-tts o Piper (TTS local) |
| Imágenes | Plantillas fijas + generador de imágenes gratuito o ilustraciones propias con un estilo único |
| Animación | FFmpeg (zoom lento, paneo, transiciones) o Remotion con plantillas |
| Subtítulos | Whisper local para sincronizar el audio y generar el .srt, luego quemarlos con FFmpeg |
| Música/ambiente | Biblioteca libre de derechos |

Flujo del script:
`guion.md → audio por parte → imágenes por escena → video con zoom/paneo → subtítulos → parte-N.mp4 (1080x1920)`

Validaciones automáticas:
- Duración de cada MP4 > 61 s
- Resolución 1080x1920
- El audio y los subtítulos terminan juntos

Criterio de salida: 3 series producidas sin tocar nada a mano y con calidad igual o mejor que la manual.

Nota: si las imágenes o la voz son realistas generadas con IA, etiqueta el contenido como IA en la plataforma.

---

## Fase 5: Agente de Feedback (3–4 días)

Tarea: leer métricas y decir qué repetir y qué descartar.

Entradas: `metricas.csv` de todas las series (al inicio lo llenas a mano desde TikTok Studio o Instagram Insights)

Salida (`contexto/aprendizajes.md`):
- Top 3 y peores 3 series, con motivo probable
- Comparativa de regiones, tipo de leyenda, tipo de gancho y duración
- Dónde se pierde más audiencia (parte 1 → 2, 2 → 3)
- 3 recomendaciones concretas para el investigador y el guionista

Integración: el investigador y el guionista leen `aprendizajes.md` en cada ejecución. Así se cierra el ciclo.

Criterio de salida: tras 2–3 ciclos, las recomendaciones cambian algo medible.

---

## Fase 6: Orquestación y aprobación (3–5 días)

Esto no es un agente de IA; es un script.

`scripts/orquestador.sh` (o un agente primario de OpenCode que solo delega):
1. Investigador → ficha
2. Guionista → guion
3. Revisor → si dice CORREGIR, vuelve al guionista (máximo 2 vueltas)
4. Aviso de aprobación del guion (Telegram bot gratuito o correo)
5. Al aprobar: producción
6. Aviso de aprobación del video
7. Al aprobar: mueve los archivos a `listos-para-publicar/`

Programación: cron de madrugada (por ejemplo 03:00) que deja una serie lista para tu revisión de la mañana.

Publicación: al inicio la programas a mano desde la app o Meta Business Suite. La API de Instagram exige cuenta profesional, aprobación de la app en Meta y archivos en un servidor público. Automatízala solo si publicar a mano se vuelve un cuello de botella real.

---

## Resumen del calendario

| Semana | Trabajo |
|---|---|
| 1 | Fase 0 + Investigador + Guionista |
| 2 | Revisor + primeras 2 series manuales |
| 3–4 | Validación manual (5 series) y ajustes |
| 5–6 | Producción automática |
| 7 | Feedback + orquestador |
| 8+ | Ciclo diario con tus dos aprobaciones |

## Riesgos que el plan no elimina
- El pago de TikTok exige 10.000 seguidores, 100.000 vistas en 30 días, partes de más de 1 minuto y que tu país sea elegible (confirma Perú en TikTok Studio).
- Muchos canales hacen este formato; la diferencia la marcan el estilo visual propio y la calidad narrativa, no la automatización.
- Los ingresos por vistas son bajos; planifica vías complementarias (marcas, afiliados) cuando haya audiencia.
