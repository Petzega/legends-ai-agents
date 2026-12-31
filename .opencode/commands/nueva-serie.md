---
description: Investiga, escribe y revisa una leyenda. Se detiene para tu aprobación.
---
Crea una serie nueva sobre: $ARGUMENTS

Coordina a los subagentes en orden, uno a la vez. No escribas tú la ficha, el guion ni la revisión.

1. Mira las carpetas de `series/` y elige `<id>`: número siguiente de 3 cifras y nombre corto, por ejemplo `001-nombre`.
2. Lanza `investigador` con la carpeta y el tema. Si el riesgo es ALTO o las fuentes son insuficientes, detente y avísame.
3. Lanza `guionista` con la carpeta.
4. Lanza `revisor` con la carpeta. Si dice CORREGIR, vuelve a `guionista` y luego a `revisor`, con un máximo de 2 correcciones.
5. Detente. Muéstrame veredicto, problemas pendientes y rutas, y pregúntame si apruebo el guion.

Solo si lo apruebo, agrega la línea en `contexto/leyendas-usadas.md`. No produzcas video ni publiques.
