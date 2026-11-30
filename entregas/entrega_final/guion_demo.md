# Presentación final · guion (martes 01/12/2026, 9 h)

15 minutos. Primero **la app en vivo** (unos 6 minutos) y después **el racional como presentación**, desde la misma app:
Acerca de → «El racional completo» → «Leer el racional» (unos 8 minutos, 12 láminas). Cristian dijo que lo que se
presenta es el racional y que después pregunta sobre eso. Las láminas cubren los ítems del racional de la consigna
(parte A) y los criterios 2, 3 y 4; lo largo está en las notas (tecla N).

| Tiempo | Bloque | Criterio |
|---|---|---|
| 0:00 – 0:30 | Qué es CICLO · el home | 1 |
| 0:30 – 6:00 | **La app en vivo**: crear el proyecto, Mis ciclos, la ficha, Explorar, Preguntar | 1, 3 y 4 |
| 6:00 – 14:00 | **El racional**: «Leer el racional» y las 12 láminas | 1 a 5 |
| 14:00 – 15:00 | Cierre y preguntas | 5 |

## Antes de entrar

- **Ventana privada** con la app (https://ciclo-udesa.netlify.app/): arranca en el home, sin proyecto. Una segunda
  pestaña con `…/presentacion/` (← → avanza; N muestra las notas).
- **El proyecto.** Decidir si se crea en vivo («Verano 27 · Mujer · Para una marca · Fast fashion», 45 segundos) o si
  ya está creado en otra pestaña normal. En vivo cuenta mejor la historia; si el tiempo aprieta, usar el ya creado.
- **Probar Preguntar una vez con internet** antes de clase. La respuesta escrita no pide clave: la app llama a una
  función de Netlify que tiene la clave de Groq (`/api/preguntar`). Si pegaste una clave nueva, usa esa.
  Soltar una foto también una vez: baja el modelo de imágenes (CLIP, una sola vez) y queda en caché.
- **Una foto de un look** en el escritorio, para soltarla en Preguntar. Si no hay, el look de ejemplo «Denim».
- **El cupo de Groq (30/11, 17:15).** La clave del proyecto tiene 200.000 tokens por día **en una ventana móvil de 24 h**
  (cada token vuelve 24 h después de usarse) y 8.000 por minuto; cada pregunta usa unos 6.000. El 30/11 a las 17:15 el
  cupo del día estaba agotado (199.251 de 200.000, la mayoría gastados en pruebas entre las 13 y las 17), así que **a
  las 9 del 01/12 todavía va a estar casi vacío**: se libera de a poco recién desde las 13. Qué hacer:
  - **Una clave nueva** (gratis): crear otra cuenta en https://console.groq.com, «API Keys» → «Create API key», y en
    Preguntar tocar «usar mi clave» y pegarla en la compu de la presentación. Va directo de tu navegador a Groq, con sus
    propios 200.000 tokens. Hacerlo antes de entrar y probar una sola pregunta.
  - **Sin clave nueva también anda:** desde la vuelta AC, si Groq no tiene cupo (429), no contesta en 12 s o no hay red,
    contestan las reglas de CICLO por escrito, sin mensaje de error. Lo único que falta es la redacción del modelo.
  - Una pregunta por minuto como mucho (8.000 tokens por minuto).
- **Correr la demo automática:** `node codigo/probar_demo.js https://ciclo-udesa.netlify.app/`. Tiene que dar
  **8 de 8**. Desde el 30/11 la demo **no gasta Groq** (bloquea `/api/preguntar`; contestan las reglas). Para probarla
  con Groq: `CON_GROQ=1 node codigo/probar_demo.js …`, una sola vez. Las preguntas de ejemplo, con y sin Groq:
  `node codigo/probar_preguntar.js https://ciclo-udesa.netlify.app/` (con Groq gasta unos 40.000 tokens y tarda 7 minutos;
  `SOLO=sin` no gasta nada).
- **El plan B sin red**, preparado el lunes (ver «Plan B» abajo): `node codigo/bajar_fotos_offline.js` con internet.
  Para publicar en Netlify, siempre `sh codigo/publicar_netlify.sh`, que deja esa carpeta afuera.

## 0:00 · Qué es CICLO · 0:30

En el home, sin tocar nada.

> «CICLO le dice a quien diseña ropa qué diseñar y cuándo: en qué momento está un corte, un material o una estampa, y
> si le conviene entrar, esperar o salir según para quién diseña. Cruza 25 años de desfiles de Vogue Runway con la
> búsqueda de Google. Escaneen el QR y síganlo en el celular.»

Bajar una vez: «Cómo funciona» y la tabla de fuentes, con su período y cada cuánto se actualizaría.

## Si preguntan · qué cambió desde la devolución del 24/11 (ahora, lámina 4)

> «Nos pusieron 6 sobre 10. Lo que nos dijeron, y lo que hicimos.»

| Nos dijeron | Lo que hicimos |
|---|---|
| Exceso de información sin recorrido claro | Cada pantalla tiene una misión: el home cuenta qué es, **Mis ciclos** es tu proyecto, **Explorar** es el mundo, la **ficha** es un atributo |
| El home tiene que narrar de dónde sale la información, qué período cubre y qué se obtiene | Home sin preguntas: una foto de pasarela, «Qué diseñar. Y cuándo.», cómo funciona y la tabla de fuentes con su período |
| Las tres preguntas sin contexto no arman expectativas | «Crear tu proyecto» en una sola pantalla, al final del home, con una línea que dice qué cambia cada respuesta. «Sólo estoy mirando» entra sin proyecto |
| «Un gráfico por vez, con un texto con su conclusión. ¿Qué unidad tiene el eje vertical?» | Mis ciclos: «Para entrar» arriba y «Para salir» abajo, cada uno con una conclusión de una línea calculada, y una sola línea de fuente que dice qué es un punto, con su (i) |
| Ordenar las tarjetas por entrar / esperar / salir | Mis tendencias agrupa por señal, con dos filas por grupo y «Ver los n» |
| ¿Qué algoritmo usan para predecir? | La ficha dice «CICLO no predice»: qué es la etapa (K-means), qué es lo punteado (el cono de la historia) y qué es 100 |
| Todo filtrado por el proyecto; lo que no se pueda, decirlo | Reddit sí se filtra por público. Google y Vogue no traen género, y la ficha lo dice |
| En «Preguntale» no funciona la IA | Una función de Netlify con la clave del proyecto: nadie pega nada. Ejemplos de conversación a la vista |
| Legibilidad; la Bodoni sólo en el logo | Escala fija de siete estilos, texto de 16 px o más, SF Pro, la Bodoni sólo en CICLO |
| Explorar sin el filtro del proyecto | «Explorar las tendencias del mundo», con el nombre del recorrido como selector y «Cambiar» |
| El brief centrado, sin temporadas que los datos no cubren | Veredicto centrado, encargos hasta 2024, y un segundo modo: «¿Lo viste venir?» |
| Sacar el texto de relleno | Releída cada línea: la lista de lo que salió está en `decisiones.md` (vuelta S) |
| Iván, 30/11: «unificar el criterio» de los gráficos y ponerlos «junto a sus secciones» | Mis ciclos: «Para entrar» arriba y «Para salir» abajo, con el mismo formato (líneas, 2010–2024, el mismo alto y ancho, título y una conclusión). El resto de la app, a confirmar con Iván |

El detalle, pedido por pedido, está en `decisiones.md`, de la vuelta K a la X.

## 0:30 · La app en vivo · 5:30

En 5:30: crear el proyecto (0:45), Mis ciclos (1:30), la ficha (0:45), Explorar (0:30), Preguntar (1:30) y
Acerca de para abrir el racional (0:30). El brief y Diseñar se ven en las láminas; si sobra tiempo, se muestran.

**1 · Crear tu proyecto** (0:45). Bajar hasta el final del home.
Nombre «Verano 27», un email, Mujer → Para una marca → Fast fashion → «Crear proyecto».
> «Todo en una pantalla. Cada respuesta dice qué cambia: el público elige qué foro de Reddit leo; el tipo de marca, qué
> plazo tenés y qué te conviene. Se guarda en este navegador, sin servidor.»

**2 · Mis ciclos** (1:45). El bloque gris es tu proyecto: «Verano 27», Mujer · Para una marca · Fast fashion, y debajo
las marcas del sector («como Zara, H&M, Shein»).
- **La línea de arriba** (es lo primero que van a preguntar): > «Cuánto se buscó cada tendencia en Google, en todo el
  mundo, de 2010 a 2024. 100 % es el año en que más se buscó; 50 %, la mitad.» Tocar el (i): Google no dice cuánta gente
  buscó, y lo medimos entre 16 palabras de moda para que no cuente que cada año se usa más Google.
- **«▲ Para entrar»**: > «De mis 15 para entrar, las 5 que más crecen.» Pasar el mouse por Gamuza: sólo se resalta su
  línea. > «Su último dato, 2024, es 86 %, y su récord fue en 2016: es el punto vacío de la línea. No es hoy: los datos de
  Google llegan a 2024. En Reddit de mujeres está en 70 %,
  y en el catálogo de Zara de febrero de 2024 había 20 prendas.» **«▼ Para salir»**, lo mismo con las que caen.
- **Si da el tiempo:** tocar «Editar», pasar a Hombre · High fashion y volver. > «Para entrar baja de 15 a 8: Mocasines,
  que está en su pico, sale para el lujo porque llegaría tarde. El Reddit pasa a ser el de hombres, desaparece Zara y
  aparecen Loewe, Miu Miu y Bottega Veneta con su puesto en Lyst.»
- **Bajar a Mis tendencias**: las tarjetas por señal, Entrar / Esperar / Salir. Pasar el mouse por una tarjeta: su línea
  se resalta.
- Si preguntan por qué cambian los gráficos con el proyecto, está en `preguntas_probables.md` (la 2).

**3 · La ficha de un atributo** (1:00). Tocar «Ver la ficha →» en Jeans baggy.
> «Pasarela, búsqueda y el Reddit de mi público. Abajo, "Cómo se lee · CICLO no predice": la etapa sale de un K-means
> sobre pasarela y búsqueda, y dice dónde está, no adónde va. Lo punteado no es un pronóstico: es cuánto se movió la
> búsqueda en 224 casos parecidos. Y 100 es el año más fuerte de esa fuente.»

**4 · Explorar ciclos** (0:45). En la barra, Explorar ciclos. Tocar **«Cambiar»** al lado del nombre del recorrido, escribir
«sat» y elegir Satén.
> «Acá no hay proyecto: es el mundo, todos los públicos y mercados. Abajo, "Probá también" con atributos cercanos.»

**5 · Preguntar** (1:30). En la barra, Preguntar.
- Tocar la sugerencia **«¿Qué material le va a un jean baggy?»**. > «Primero la respuesta, después el número que la
  sostiene, con su fuente.» Abrir **«Qué se le mandó al modelo»**: > «Esto es todo lo que recibió: métricas ya
  calculadas, no filas de datos. Lo que dice se puede auditar contra esto.»
- Soltar la foto. > «CLIP la lee en mi navegador; la foto no sale de la compu. Lo que leyó son chips: si se equivoca,
  lo corrijo con la ×, y la respuesta se rehace.»

**6 · El brief, la pirueta** (1:15). En la barra, El brief → «Aceptar el brief». Elegir corte, material y estampa.
> «Un encargo de una casa real, con su foto de Vogue. Diseño en tres toques y CICLO me dice si tuve ojo: cada elección
> se juzga con su serie de búsqueda real. Los puntos son una regla de juego, y la pantalla lo dice.»
Si sobra tiempo, la pestaña «¿Lo viste venir?».

## 6:00 · El racional, lámina por lámina · 8:00

**El camino exacto:** en la barra, **Acerca de** → bajar hasta **8 · El racional completo** → tocar el **+** → **Leer el
racional →** (abre `/presentacion/` en la misma pestaña). Apretar **F** para pantalla completa. **→** avanza, **←** vuelve,
**N** muestra las notas. Para volver a la app: **Esc** y «← Volver a CICLO» (vuelve a Acerca de).

| # | Lámina | Tiempo | Qué decir (una frase; el resto está en las notas) |
|---|---|---|---|
| 1 | Portada | 0:15 | «CICLO: qué diseñar y cuándo.» |
| 2 | Decidir antes de saber | 0:45 | Quien diseña decide antes de saber; hoy, con informes pagos (WGSN, Tagwalk, Heuritech) que no muestran el cálculo. |
| 3 | Hipótesis | 0:45 | Pasarela y búsqueda ubican cada atributo en su etapa; Reddit lo confirma. No afirmamos que prediga. |
| 4 | Hitos | 0:45 | Octubre: ningún método predijo, nace el cono (lo encontró la IA). 24/11: el rediseño (la cátedra). 29–30/11: los gráficos de tu proyecto, menos texto (nosotros). |
| 5 | Las fuentes y cómo se cruzan | 0:50 | Es el cuadro de Acerca de: dos fuentes entran al modelo, la clave es atributo × año, las demás comprueban. |
| 6 | Calculado o interpretado | 0:40 | Lo medido lleva su (i); lo que escribe el modelo dice quién contestó. |
| 7 | Lo que los datos no dicen | 0:35 | Llegan a 2024, sin género en Google ni Vogue, Reddit sin país, no predice. |
| 8 | La IA redacta, no decide | 0:50 | Qué pregunta responde, qué recibe (métricas, nunca filas), qué devuelve y qué pasa si falla. |
| 9 | Dos recorridos | 0:30 | Con proyecto y sin proyecto. |
| 10 | Un sistema, una pantalla clave | 0:45 | SF Pro en una escala, color = señal, azul = se toca, grilla de 12; Mis ciclos antes y después. |
| 11 | Del boceto al código | 0:45 | Bocetos antes de la IA, lo que se decidió en código, lo que rechazamos. |
| 12 | El brief y links | 0:25 | La pirueta, el link de la app y el del repositorio. |

Total: 7:50. Si el tiempo aprieta, la 9 y la 11 se dicen en una frase cada una.

## Si preguntan · criterio 2, lo calculado y lo inferido (lámina 6)

Abrir **Acerca de → 3 · De dónde es cada dato** (y, si hace falta, la lámina 01 del making of).
- **Calculado (medido):** la búsqueda (GREL: Google Trends, todo el mundo, cada año sobre la mediana de 16 búsquedas
  de moda, a 100 en su año más fuerte entre 2010 y 2024), la etapa (K-means sobre pasarela y búsqueda, 17 atributos),
  la señal (etapa + tipo de marca, por una regla fija) y el cono (224 tramos de la historia de la búsqueda).
- **Interpretado:** lo que lee CLIP en una foto de pasarela o en la que subís. Se marca «interpretado», nunca «medido».
- **Prestado:** cuando un atributo no tiene serie propia y toma la de un pariente. Se marca «prestado» y dice de cuál.
- **Inferido por el LLM:** sólo la redacción de Preguntar. El modelo no calcula: recibe los números ya hechos y tiene
  prohibido decir uno que no esté en DATOS. Cada mensaje dice quién contestó: el modelo (con sus tokens), CLIP o las reglas de CICLO.
- **Dónde se ve en la pantalla:** la (i) al lado de cada dato abre su fuente en tres renglones (fuente · país · años,
  qué es, un límite). Pasar el mouse no abre nada: nunca hay dos carteles a la vez.
- **Límites, dichos en la pantalla:** Google y Vogue no separan por género (sólo Reddit); 2025 queda afuera por el salto
  de medición de Google; un pico en 2010 puede ser de antes; el K-means cubre los atributos con pasarela y búsqueda (13
  de los 65 de Mis ciclos), el resto decide por la búsqueda; CICLO no pronostica.

## Si preguntan · criterio 3, el system prompt (lámina 8)

Lámina 02 del making of («El system prompt», con ↓ para el antes y el después).
- **Qué pregunta responde:** las dudas de quien está diseñando una prenda («¿qué material le va a un jean baggy?»).
- **El prompt:** `prompts/prompt_asistente_v9.md`. Las nueve versiones están en `prompts/`, ninguna se sobreescribe.
  > «La devolución del 03/11 fue "tengo que leer muchas cosas que no aportan valor". La v7 contesta primero: una
  > conclusión de 20 palabras, un número que la sostiene y, al final, lo que falta.»
- **Qué contexto se le manda:** las instrucciones, DATOS (las métricas de los atributos que nombra la pregunta, ya
  calculadas, con su unidad y su fuente), el perfil del proyecto, tu diseño y lo que CLIP leyó de la foto. Se ve
  entero en «Qué se le mandó al modelo».
- **Qué devuelve:** un JSON con `conclusion`, `respaldo`, `detalle`, `accion`, `atributos`, `datos`,
  `fuera_de_datos`, `acciones` y `siguiente`. La app lo arma en la burbuja.
- **Con qué:** `openai/gpt-oss-120b` en Groq (y `gpt-oss-20b` de reserva), a través de
  `netlify/functions/preguntar.mjs`, que tiene la clave en una variable de entorno.
- **Límites:** no inventa cifras, años ni marcas; si no hay dato, empieza por lo que sí hay y lo que falta va al final;
  si le piden futuro, dice que CICLO no pronostica. Si Groq no responde, la respuesta la arman reglas, y lo dice.

## Si preguntan · criterio 4, de Figma a código (lámina 11)

Láminas 03 a 06 del making of.
- **03 · El prototipo original** (5/10, Figma): la etapa como posición, las vistas, la paleta. La app no se construyó
  leyendo el Figma: se escribió en código con Claude Code. El MCP de Figma se usó para subir capturas y, el 03/11, para
  reconstruir en Figma el sistema desde el código. Lo que corregimos con el oficio: el jean es un material; el jersey,
  tela de remera.
- **04 · «Muy IA»** (27/10): la referencia de Apple, tomada como sistema y no como marca.
- **05 · La devolución del 24/11**: el home sin preguntas y Mis ciclos con un gráfico por vez y su conclusión. Y la de
  Iván del 30/11: un solo formato de gráfico («Para entrar» arriba, «Para salir» abajo).
- **06 · Cómo quedó**: una app, no una entrega.
- **Lo que se decidió fuera de Figma:** los estados de lo que se toca, el celular a 393 px (cada gráfico de Mis ciclos a todo el ancho, con la leyenda abajo),
  la carga del modelo de imágenes, los errores (Groq sin respuesta, el límite del plan, una foto que CLIP no reconoce,
  un atributo sin serie), el modo sin red y el proyecto guardado en el navegador.
- **La diferencia más grande con el Figma:** desde el 17/11, fondo blanco y fotos de pasarela a sangre. El Figma sigue
  mostrando el sistema del 03/11, y el racional lo dice.

## 14:00 · Cierre y preguntas · 1:00

Lámina 08 del making of, con el QR.
- La app: https://ciclo-udesa.netlify.app/ (la misma en https://felipeberney-boop.github.io/ciclo/)
- El repositorio: https://github.com/felipeberney-boop/ciclo
- El racional: `entregas/entrega_4/racional.pdf`, y en la app, **Acerca de**.

> «CICLO no predice la moda: te dice, con datos que se pueden auditar, en qué momento está lo que querés usar y si a tu
> marca le conviene entrar ahora.»

## Plan B

- **Groq no responde:** la burbuja se arma igual con lo medido y dice por qué no hay texto. Con una foto, la devolución
  la arman reglas, y lo dice.
- **Límite de Groq** (8.000 tokens por minuto en el plan gratis): la burbuja dice «Groq pide esperar… Reintento en N s»
  y reintenta sola. Mientras, explicar los chips o la curva.
- **Sin internet en la sala:** con las fotos bajadas el lunes (`node codigo/bajar_fotos_offline.js`), abrir la app local:
  `cd app && python3 -m http.server 8000` y **http://localhost:8000/?offline=1**. Anda todo menos la respuesta escrita de
  Preguntar, los looks parecidos a una foto subida y las tipografías de Google (usa las del sistema). CLIP necesita el
  modelo en caché: abrir Preguntar y soltar una foto con internet antes.
- **No carga nada:** el recorrido en capturas del readme (`entregas/entrega_4/recorrido/`).

## Dónde cortar si vas justo

1. Explorar ciclos (el paso 4): de la ficha, directo a Preguntar.
2. En el criterio 4, las láminas 04 y 06: quedarse con 03 y 05.
3. **Nunca cortar Preguntar ni El brief**: son la IA en tiempo real y la pirueta, que pide la consigna.
