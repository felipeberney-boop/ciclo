# CICLO

Web app que ubica atributos de moda —un color, una estampa, un corte, un material— en una de cinco
etapas de su ciclo de vida: **emergente, en ascenso, en pico, saturada o en retorno**.

Es para quien diseña ropa y tiene que decidir qué diseñar, qué mandar a producir o si algo que ya hizo sigue vigente.
Cruza lo que muestra la pasarela con lo que busca la gente y, según el tipo de marca, dice Entrar, Esperar o Salir, con
el dato que lo sostiene. No predice: lee en qué punto está cada atributo hoy.

**App:** https://felipeberney-boop.github.io/ciclo/

**Racional:** [racional.md](entregas/entrega_4/racional.md) · [PDF](entregas/entrega_4/racional.pdf)

**Repositorio:** https://github.com/felipeberney-boop/ciclo

**Making of** (apoyo de la presentación): https://felipeberney-boop.github.io/ciclo/presentacion/

**Figma:** https://www.figma.com/design/4lvJEf2ZjBX87sXEySXqa7

<img src="entregas/entrega_3/ciclo_qr.png" alt="QR a la app" width="180">

| | |
|---|---|
| **También en Netlify** | https://ciclo-udesa.netlify.app |
| De Figma al código · preguntas probables | [figma_a_codigo.md](entregas/entrega_3/figma_a_codigo.md) · [preguntas_probables.md](entregas/entrega_3/preguntas_probables.md) |
| Guion de la demo de la Entrega 4 | [guion_demo.md](entregas/entrega_4/guion_demo.md) · el de la Entrega 3, [acá](entregas/entrega_3/guion_demo.md) |
| **Entrega 4 · el racional** | [racional.md](entregas/entrega_4/racional.md) · [PDF](entregas/entrega_4/racional.pdf): el problema, los datos, el modelo, el diseño y quién decidió qué |
| Entrega 4 · la consigna | [consigna.md](entregas/entrega_4/consigna.md), copiada de la página de la materia |
| Entrega 4 · la pirueta | [El brief](https://felipeberney-boop.github.io/ciclo/#mover), en «Más»: te llega un encargo de una casa real («Loewe · Otoño 2028 · Un abrigo»), diseñás en tres toques y CICLO puntúa el mismo look para lujo, contemporary y fast fashion |
| Entrega 4 · las pantallas en papel, para corregir en clase | [PDF, 14 hojas A4](entregas/entrega_4/disenos_en_papel/ciclo_disenos_en_papel_entrega_4.pdf) · página 4 del Figma |

Materia: *Sistemas generativos e IA para Diseño* (K534/K576) · Universidad de San Andrés · 2º semestre 2026
Docentes: Cristian Reynaga e Iván Fardjoume

## Integrantes

- Felipe Berney
- Abril Dobler

## Link al sitio

| | |
|---|---|
| App publicada (oficial) | https://felipeberney-boop.github.io/ciclo/ |
| Presentación Entrega 3 | [`entregas/entrega_3/presentacion/`](entregas/entrega_3/presentacion/): salió de la app publicada el 04/11 (la app es un producto, no una entrega). Se abre con `cd entregas/entrega_3/presentacion && python3 -m http.server` |
| También en Netlify | https://ciclo-udesa.netlify.app — la misma app, publicada el 03/11/2026 (la cátedra acepta Netlify o Vercel). La oficial, la del QR, es la de GitHub Pages |
| Cómo se publica | GitHub Pages publica la carpeta `app/` en cada push que la toca (`.github/workflows/publicar_app.yml`). Netlify publica la misma carpeta a mano: `npx netlify-cli deploy --prod --dir app`. La app no necesita servidor |

## El recorrido, paso a paso

### La entrada: el home y tu proyecto (desde el 24/11)

Hasta el 24/11 la app abría con tres preguntas en pasos. Después de la devolución de la Entrega 4 abre en un home que
explica qué es antes de pedir nada, y las tres preguntas pasaron a «Creá tu proyecto», al final, en una sola pantalla.
Está contado en `decisiones.md` y en `entregas/entrega_4/plan_rediseno.md`.

**1 · El home.** Qué diseñar y cuándo, en una línea; abajo, «Bajá para ver cómo funciona».

![Paso 1: el home](entregas/entrega_4/recorrido/paso_01_home.png)

**2 · Una idea por pantalla**, con una foto de pasarela que cambia al bajar: cómo funciona, de dónde salen los datos (con
país y período) y qué señal obtenés.

![Paso 2: cómo funciona](entregas/entrega_4/recorrido/paso_02_como_funciona.png)

**3 · Creá tu proyecto.** Nombre, email, para quién diseñás, para una marca o por tu cuenta, y el tipo de marca. Se guarda
en el navegador. «Sólo estoy mirando» va a Explorar sin proyecto, y la pantalla lo recuerda:

![Sólo mirando: Explorar sin proyecto](entregas/entrega_4/recorrido/paso_17_solo_mirando.png)

![Paso 3: crear tu proyecto](entregas/entrega_4/recorrido/paso_03_crear_tu_proyecto.png)

En el celular:

<img src="entregas/entrega_4/recorrido/paso_01_home_celular.png" alt="Paso 1 en el celular" width="200"> <img src="entregas/entrega_4/recorrido/paso_02_como_funciona_celular.png" alt="Paso 2 en el celular" width="200"> <img src="entregas/entrega_4/recorrido/paso_03_crear_tu_proyecto_celular.png" alt="Paso 3 en el celular" width="200">

### El uso

**4 · Mis ciclos, arriba: qué gana y qué pierde terreno.** Una línea con el resumen («29 ganan terreno, 32 lo pierden») y
«Ver el gráfico», que despliega los dos gráficos (abierto la primera vez). Cada tarjeta trae su mini barra de búsqueda
2022→2024.

![Paso 4: Mis ciclos](entregas/entrega_4/recorrido/paso_04_mis_ciclos.png)

**5 · Mis tendencias.** Los 65 atributos agrupados por su señal (Entrar, Esperar, Salir), dos filas por grupo y «Ver los
n», con el Reddit de tu público. Abajo, el próximo encargo de El brief.

![Paso 5: Mis tendencias](entregas/entrega_4/recorrido/paso_05_mis_tendencias.png)

Por tu cuenta, donde una marca vería Esperar aparece Explorar:

![Por tu cuenta: Explorar](entregas/entrega_4/recorrido/paso_16_por_tu_cuenta_explorar.png)

**6 · Un atributo abre su ficha**, sólo con lo de tu proyecto: primero su señal y el porqué, después «Diseñar con…»; tu
ventana y el Reddit de tu público. Debajo del gráfico, «Cómo se lee · CICLO no predice».

![Paso 6: la ficha del atributo](entregas/entrega_4/recorrido/paso_06_ficha_del_atributo.png)

**7 · «Diseñar con…» lleva a Diseñar**, con el atributo fijo arriba. Sólo pregunta lo que falta.

![Paso 7: Diseñar con el atributo fijo](entregas/entrega_4/recorrido/paso_07_disenar_con_el_atributo_fijo.png)

**8 · Explorar las tendencias del mundo**: lo mismo para todos, sin proyecto y sin señal. Arriba, el buscador y las
categorías; después, seis filas de tarjetas.

![Paso 8: Explorar ciclos](entregas/entrega_4/recorrido/paso_08_explorar.png)

**9 · El recorrido de cualquier atributo.** El nombre en el título es el selector: abre un panel con buscador y las cuatro
familias.

![Paso 9: el selector del recorrido](entregas/entrega_4/recorrido/paso_09_explorar_selector.png)

![Paso 10: el recorrido de satén](entregas/entrega_4/recorrido/paso_10_explorar_recorrido.png)

**11 · Preguntale a CICLO** («Preguntar» en el menú). Le preguntás por un atributo, una marca o un diseño tuyo, en un solo hilo. Una imagen, soltada en cualquier parte de la app, se vuelve tu mensaje; la respuesta trae adentro lo que leyó CLIP (chips que se corrigen, con su señal), la curva que importa, los looks de pasarela parecidos y la devolución. Desde el 24/11 la respuesta escrita anda sin pegar una clave (una función de Netlify llama a Groq); si el modelo no está, contestan las reglas, y lo dice.

![Paso 11: Preguntale a CICLO](entregas/entrega_4/recorrido/paso_11_preguntar.png)

**12 · El brief.** Un encargo de una casa real, tres toques y un veredicto.

![Paso 12: El brief](entregas/entrega_4/recorrido/paso_12_el_brief.png)

**13 · ¿Lo viste venir?** Un look de archivo (2012–2021) y un atributo: ¿la búsqueda subió, se quedó o bajó los tres años
siguientes? Después, la curva medida.

![Paso 13: ¿Lo viste venir?](entregas/entrega_4/recorrido/paso_13_lo_viste_venir.png)

**14 · Una pieza de archivo.** Clavar un brief o acertar tres seguidas desbloquea un look icónico del corpus…

![Paso 14: una pieza de archivo](entregas/entrega_4/recorrido/paso_14_pieza_de_archivo.png)

**15 · …que se guarda en Tu archivo**, en Mi cuenta.

![Paso 15: Tu archivo](entregas/entrega_4/recorrido/paso_15_tu_archivo.png)

En el celular:

<img src="entregas/entrega_4/recorrido/paso_04_mis_ciclos_celular.png" alt="Mis ciclos en el celular" width="200"> <img src="entregas/entrega_4/recorrido/paso_06_ficha_del_atributo_celular.png" alt="La ficha en el celular" width="200"> <img src="entregas/entrega_4/recorrido/paso_08_explorar_celular.png" alt="Explorar en el celular" width="200">

**Y además.** La pirueta, «El brief»: un encargo de una casa real con un look de su desfile, tres toques de diseño (forma, material, estampa) y un veredicto en lenguaje de moda; al final, el mismo look puntuado para tres casas, porque lo que sube es del lujo y lo que está en su pico es del fast fashion. También «Cómo se arma una señal», arriba de todo en Método, y El ciclo.

| | |
|---|---|
| ![El brief: el encargo](entregas/entrega_4/capturas/captura_19_el_brief.png) | ![El brief: el veredicto](entregas/entrega_4/capturas/captura_20_el_brief_veredicto.png) |

![Cómo se arma una señal: cuatro de los siete pasos](entregas/entrega_4/capturas/captura_18_como_se_arma_una_lectura.png)

| | |
|---|---|
| ![Adiviná vos](entregas/entrega_4/capturas/captura_17_adivina_vos.png) | ![El ciclo](entregas/entrega_4/capturas/captura_06_el_ciclo.png) |

Las capturas del recorrido se regeneran con `node codigo/capturar_recorrido.js` (app servida en el puerto 8000). Las 17
vistas de `entregas/entrega_4/capturas/` —Diseñar, el ciclo, el modelo, calzado, Método, el celular, Adiviná vos— con
`node codigo/capturar_pantallas_de_la_app.js`. Las de entregas anteriores quedaron como estaban: `entregas/entrega_3/`
(recorrido con la entrada de antes, y capturas del 03/11) y `entregas/entrega_2/capturas/`.

### La demo sin red (plan B para el martes)

Las fotos de pasarela se cargan desde assets.vogue.com. Si la red de la facu no deja, se bajan antes y la app las toma
de una carpeta local. Desde la raíz del repo, con red, el lunes:

```
node codigo/bajar_fotos_offline.js            # baja 1.138 fotos a app/fotos_offline/ (unos 44 MB)
node codigo/bajar_fotos_offline.js --contar   # sólo dice cuántas son, sin bajar nada
```

El martes, sin red:

```
cd app && python3 -m http.server 8000
```

y abrir **http://localhost:8000/?offline=1**.

- **Qué baja.** Todas las fotos de Vogue que nombra la app, a 480 px: las tarjetas de Mis ciclos y Explorar, la ficha,
  los pasos de Diseñar, El brief y su archivo, el home y las fotos por público. Además baja los 600 primeros looks de
  la pared de Acerca de, a 160 px, y los cinco ejemplos de Preguntar.
- **Qué no baja.** Los looks parecidos de Preguntar a una foto que sube la persona (salen de 14.000): sin red, esas
  respuestas aparecen sin foto.
- **Si se corta, se vuelve a correr.** Sigue desde donde quedó y no baja de nuevo lo que ya está.
- **Qué hace `?offline=1`.** Usa una foto local sólo si está en `app/fotos_offline/indice.json`; lo que falte se sigue
  pidiendo a Vogue. Sin `?offline=1`, la app no cambia.
- **Qué más depende de la red.** Las tipografías (Google Fonts): sin red, la app usa las del sistema.
- **No se publica.** `app/fotos_offline/` está en `.gitignore` porque son fotos de Vogue: GitHub Pages no la ve.
  Netlify sube `app/` desde el disco y no mira `.gitignore`, así que **en Netlify se publica siempre con
  `sh codigo/publicar_netlify.sh`**, que copia `app/` sin esa carpeta y publica la copia. Nunca con
  `netlify deploy --dir app` directo.

## Hipótesis

Cruzando lo que la pasarela propone con lo que la gente busca y lo que el mercado masivo vende, se
puede ubicar cada atributo de moda en una etapa de su ciclo de vida. Y se puede hacer **sin que nadie
etiquete las etapas a mano**: el modelo agrupa los atributos que se mueven parecido y recién después
nosotros leemos qué etapa es cada grupo.

La unidad de análisis es el **atributo**, no la prenda ni «la tendencia»: es lo único que se puede
contar en las cinco capas a la vez.

**Ajustada en la Entrega 3:** cruzando lo que propone la pasarela con lo que busca la gente, CICLO ubica cada atributo
en su etapa y distingue lo que está subiendo de lo que no, y esa lectura coincide con fuentes que el modelo nunca vio
(Reddit, Lyst, Amazon). El detalle, prueba por prueba, está en `hipotesis.md`.

## Cómo correrlo

No tiene build ni dependencias. La carpeta `app/` es un único archivo HTML.

```bash
cd app
python3 -m http.server 8000
```

Publicada en GitHub Pages desde la carpeta `app/`, sin comando de build. Nada corre en un servidor: los dos
modelos de lenguaje (IA-5 e IA-8) llaman a Groq desde el navegador con la clave que pega cada uno. Netlify
publica la misma carpeta `app/` desde el 03/11/2026.

Lo único que carga de afuera son las tipografías: la del sistema, y de Google Fonts, Inter como reemplazo de SF Pro.
Sin conexión funciona igual, con las tipografías del sistema.

## Las pantallas

| | |
|---|---|
| Entrada | Tres preguntas, siempre: para quién diseñás, si trabajás para una marca o por tu cuenta, y la categoría. Después, Tendencias. «Cambiar perfil» vuelve acá |
| Tendencias | La pantalla principal. Abre con un gráfico animado que rota entre cinco lecturas de la búsqueda mundial: qué sube y qué baja, qué está en su máximo, cuándo picó cada uno, lo que vuelve y uno contra otro. Debajo, los atributos con dato medido, con su etapa y su señal. La marca CICLO lleva acá |
| El ciclo | Cuándo picó cada uno de los 65 atributos con serie y cuánto tardó en volver; el recorrido de cada uno por pasarela, búsqueda y Reddit hasta 2030, y los jeans por corte |
| Diseñar | Paso a paso: prenda › tipo › corte › tiro › material › color › estampa › detalle, con la señal y la procedencia de cada opción, una barra con lo elegido y la ficha final |
| Preguntale a CICLO | «Preguntar» en el menú. Desde el 16/11 (antes «Buscar por imagen» y «Preguntar», juntas el 10/11 como «Tiza», y el 16/11 «Lectura», que no decía que era una conversación). Un solo hilo: la imagen que soltás es tu mensaje y la respuesta trae adentro los chips de CLIP (se corrigen y la misma respuesta se rehace), la curva que importa, los looks parecidos y la devolución; una pregunta por una marca trae su recorrido en Lyst con el corte de Q1-26. Cuatro preguntas sugeridas y tres looks de ejemplo al entrar. Con tu API key de Groq la escribe un LLM (prompt v9); sin clave, lo medido igual y reglas fijas, y lo dice. Si Groq pide esperar, la respuesta cuenta los segundos y reintenta sola |
| El brief | La pirueta. Un encargo de una casa real (foto de Vogue Runway), tres toques (forma, material y estampa, cada opción con su foto de pasarela) y un veredicto: cada elección sube, está en pico, quieta o baja según su búsqueda 2022→2024, y el mismo look se puntúa para lujo, contemporary y fast fashion. Reemplazó a Adiviná vos en «Más» el 10/11 (sigue en `#adivina`) |
| Retornos | Qué vuelve y cada cuánto, con la misma serie y la misma regla de El ciclo |
| Acerca de (antes Método) | «Cómo se arma una señal»: de los datos a la señal, en siete pasos; fuentes, recortes y límites declarados. El modelo (K-means paso a paso) y Marcas (Lyst) salieron de la navegación el 10/11 y siguen en `#etapas` y `#marcas` |

## Fuentes de datos

Los datasets originales **no están en el repositorio**: superan el límite de GitHub o requieren cuenta
para descargarlos. En `datasets/fuentes_y_descargas.md` está el link de descarga, la fecha en que lo
bajamos y la licencia de cada uno. En `datasets/diccionario.md`, qué significa cada columna.

| Capa | Fuente | Volumen usado | Período |
|---|---|---|---|
| Pasarela | Vogue Runway | 902.566 looks de colección | 2000–2023 |
| Búsqueda | Google Trends | 65 series mundiales + 14 términos en Argentina | 2004–2024 |
| Compra | Google Shopping | 25 términos | 2008–2025 |
| Redes | Reddit vía Arctic Shift | 4.404 posts de r/femalefashionadvice | 2012–2025 |
| Marcas | Lyst Index | 34 trimestres, 55 marcas | Q1-18 a Q2-26 |
| Alfombra roja | Launchmetrics | Met Gala 2025 | 2025 |
| Venta masiva | H&M Personalized Fashion Recommendations | 30.570.975 compras de adulto | 2018–2020 |
| Reseñas | Amazon Reviews | 1,1 M de reseñas | 2012–2023 |
| Catálogo | Zara feb-2024 + Wish 2020 | 1.593 productos | 2020–2024 |

Las series ya procesadas que usa la app están en `datasets_procesados/`.

## Dónde interviene la IA

Ocho puntos. Tres corren una sola vez, en batch; el resto se dispara con el usuario.

| | Momento | Técnica | Cuándo |
|---|---|---|---|
| IA-1 | Etiquetado de pasarela | Modelo de visión | batch |
| IA-2 | Enlace de registros entre las 8 fuentes | Comparación de pares + clasificación | batch |
| IA-3 | Agrupar atributos | K-means no supervisado, k=4 | al cargar |
| IA-4 | Ubicar una tendencia nueva | Asignación al centroide más cercano | en vivo |
| IA-5 | Leer y recomendar | LLM (Groq) con prompt RACE, desde el navegador con tu API key | en vivo |
| IA-6 | Consulta por imagen | CLIP en el navegador: zero-shot + looks parecidos | en vivo |
| IA-7 | Diseñar: referencias y colores | CLIP sobre la pasarela de Vogue | batch |
| IA-8 | Preguntale a CICLO | LLM (Groq) desde el navegador, con tu API key y `llm/ciclo_datos.md` | en vivo |

**La regla que atraviesa todo:** el modelo de lenguaje nunca ve una fila de la base. Recibe métricas ya
calculadas —nivel, momento, crecimiento, distancia al pico— y el tipo de cliente. Todo lo que devuelve
aparece en la interfaz marcado como interpretación. Los prompts están versionados en `prompts/`.

**Claves de API:** no hay ninguna en el repositorio. IA-5 (Recorridos → «Pedir lectura en vivo») e IA-8
(«Preguntale a CICLO»; antes «Preguntar», «Tiza» y «Lectura») funcionan como la V2 de la clase: cada uno pega su API key de Groq en la página, queda guardada
sólo en su navegador y es la misma para los dos. El `.gitignore` bloquea `.env` y similares.

## El modelo

K-means sobre 17 atributos que existen a la vez en la pasarela y en Google Trends, con cuatro variables
estandarizadas: nivel y momento en pasarela, nivel y momento en búsqueda. La búsqueda llega hasta 2024:
nivel 2023–24 contra su máximo, momento 2023–24 contra 2020–21 (`codigo/recalcular_kmeans_sin_2025.py`). La pasarela
llega hasta 2025: nivel 2024–25 contra su máximo, momento 2023–25 contra 2020–22; lunares y piel, que no llegan a 2025,
conservan 2022–23 y 2021–23 contra 2018–20.

`k = 4`. La silhouette no elige cuatro (k=2 0,280 · k=3 0,303 · k=4 0,299 · k=5 0,310): los datos no piden
cuatro, pero con menos no se separan etapas. Con 4, el grupo más chico tiene dos (Y2K y jeans amplios). Los grupos se nombran por la
combinación de etapas teóricas más cercana a los cuatro centros a la vez.

Los grupos que encontró, leídos como etapas (jeans ya reagrupados: mom y boyfriend cuentan en los medios):

- **En ascenso** — Y2K · Jeans amplios
- **En pico** — Cargo · Buzo/hoodie · Floral · Trench · Blazer oversize
- **Saturada** — Jeans medios · Jeans ajustados · Lunares · Cuero · Animal print · Encaje · Cuadros · Kimono · Capa · Piel
- **En retorno** — ninguno, desde la corrección de la pasarela (18/11)

Hasta el 20/10/2026 el modelo usaba la búsqueda 2024–25. Sacar ese año y después reagrupar los jeans (mom y
boyfriend a los medios) movió varios atributos de grupo; los pasos intermedios están en `decisiones.md`. La
asignación de arriba es la vigente desde el 18/11/2026: ese día se corrigió la pasarela de 2022–2023. Vogue dejó de
etiquetar los looks (en 2023 sólo tiene etiquetas el 48 %, y Fall 2023 ninguno), y la serie caía por falta de etiquetas,
no por la moda. Ahora esos dos años los lee un clasificador CLIP entrenado con las etiquetas de 2010–2021, sobre todos
los looks; cambiaron 15 de las 17 etapas. El mismo día entraron al modelo 2024 y 2025 (20.000 looks por año de otro
dataset de Vogue Runway, leídos con CLIP): cambiaron 6 más (jeans medios y ajustados, kimono, capa y piel a «saturada»;
cargo, de «en ascenso» a «en pico»). El proceso está en `codigo/pasarela_clip/` y en `decisiones.md`.

Validado contra dos capas que el modelo no usó: reseñas de Amazon (2019→2022) y Google Shopping
(2021-22→2024-25). El orden se respeta: lo que está en ascenso sube más en Google Shopping (mediana +95 %) que lo que
está en pico (+53 %) y que lo saturado (+24 %); en Amazon, +51 %, +48 % y +25 %.

## Decisiones de diseño

- **La etapa se codifica como posición en una pista, no como color.** Hay cinco etapas y el color ya
  está ocupado por la ropa, que es el dato que la usuaria vino a ver. La posición es además el canal
  perceptual más preciso (Munzner).
- **El color dice una sola cosa: si conviene avanzar o frenar.** Verde, ámbar y rojo son la señal —Entrar,
  Esperar (o Explorar, si diseñás por tu cuenta), Salir—, siempre con la palabra y un ícono; lo que no tiene dato
  es neutro. «▲ Gana presencia» y «▼ Pierde presencia» llevan el mismo verde y rojo, sólo en la palabra y la flecha.
  De dónde sale el dato se dice sin color: ● medido, ◇ interpretado (punteado), ↪ prestado. Los gráficos usan color
  sólo para separar sus series. Hay un único color más: **el azul, que significa «se puede tocar»** (botones de
  acción, links, la opción elegida).
- **Como una página de producto, pero de ropa.** Desde el 27/10 la app adapta el sistema de diseño de Apple que nos
  pasó la cátedra como referencia (Iván Fardjoume, el DESIGN.md de shadcn.io; ver `diseno/referencias/`), sin su marca: la tipografía del sistema (SF Pro en Mac e iPhone, Inter en el resto), títulos
  centrados en semibold, un lienzo gris perla con tarjetas blancas de 18 px, píldoras, ningún texto en mayúsculas
  espaciadas, sin sombras en la interfaz y un bloque oscuro para lo que gana y pierde terreno. La interfaz se corre
  para que hablen las prendas: sus dibujos y sus paletas. Siempre en claro. Antes fue una revista (Bodoni y crema,
  20/10); las versiones viejas están en `diseno/prototipos/versiones_de_la_app/`.
- **La entrada es por prenda y por corte.** Dentro de un mismo atributo hay ciclos opuestos: si se mira
  «denim» agregado, los amplios y los ajustados se cancelan y no se ve nada.
- **Ningún número aparece sin su fuente.** Cada ficha declara qué capa puede y qué capa no puede responder.

El registro completo de lo que se probó y se descartó está en `decisiones.md`. Qué parte de la hipótesis está verificada,
qué está refutada y qué falta probar, con cada prueba y su fuente, está en `hipotesis.md`.
La evolución del proyecto, versión por versión, está en `historial.md` — y cada versión tiene su commit
fechado en el historial de este repositorio.

## Licencias y atribución

Verificado el 13/10/2026 fuente por fuente. **Tres de las fuentes no declaran ninguna licencia** —
Vogue Runway, Amazon Reviews y Wish—, lo que no significa que sean libres sino que nadie otorgó
permiso explícito. Las usamos sólo para análisis académico, no redistribuimos ningún dataset y
citamos cada origen. El detalle está en `datasets/fuentes_y_descargas.md`.

La única cita formalmente exigida es la de Amazon Reviews:

> Hou, Y., Li, J., He, Z., Yan, A., Chen, X., & McAuley, J. (2024). *Bridging Language and Items for
> Retrieval and Recommendation.* arXiv:2403.03952.

Google Trends se usa bajo los términos de servicio de Google, con atribución y sin redistribuir.
H&M es de una competencia de Kaggle: uso académico y no comercial. El Lyst Index es contenido
editorial de Lyst, citado por trimestre y sin redistribuir el informe.

El Zara de febrero 2024 es «ZARA Sales» de Kaggle (`xontoloyo/data-penjualan-zara`), con licencia MIT.
No se había guardado el link: lo identificamos y verificamos contra la copia del Drive (mismo tamaño
exacto, filas, SKU y fecha). El detalle está en `datasets/fuentes_y_descargas.md`.

## Límites declarados

- **No detectamos lo emergente.** La pasarela llega hasta 2025 (2024–2025 con una muestra de 20.000 looks por año), y
  aun así ningún atributo del set está empezando.
- **El corpus mezcla menswear y womenswear.** Separarlo exige volver a agregar desde el archivo original.
- **El calzado se mide poco, y lo intentamos dos veces.** Google Trends (14 términos): entran «sneakers» y
  «loafers»; «sandals» mide el verano, y los demás son ruido o vuelven sin señal. CLIP sobre 14.000 looks de pasarela:
  acierta zapatillas (8 de 8) y botas texanas (7 de 8), pero lee la ropa, no el zapato; chatitas, plataformas y
  guillerminas, 0 de 8. Quedan cinco estilos que ninguna fuente mide; se muestran igual en Diseñar, con el motivo.
  Es donde Lyst ve las señales más fuertes de 2023 y 2024.
- **Google Trends tiene deriva:** el salto de medición empieza en 2025 (cambio medio +18,9 contra +3,2
  histórico; 12 de 16 series tocan su máximo ese año) y sigue en 2026. La búsqueda se mide hasta 2024; 2025
  se dibuja tenue y 2026 se excluye. El K-means usa la búsqueda hasta 2024.
- **Lyst recalibró su fórmula en Q1-26.** Es un corte en la serie, no un crecimiento real: las métricas
  se calculan dentro de cada tramo, nunca a través.
- **Zara 2018–22 y Mix de marcas son sintéticos.** Correlación casi nula entre variables. Sirven para
  mostrar el método, no para concluir.
- **Pinterest y TikTok** piden sesión iniciada. **Instagram** no tiene serie histórica de hashtags a
  ningún precio: es un resultado negativo documentado, no un olvido.

## Qué falta

Separar pasarela y venta por género (declarado como límite en Acerca de). Leer el calzado recortando los pies de
cada foto, que es lo único que permitiría medir chatitas, plataformas o guillerminas en la pasarela.

## Estructura del repositorio

```
ciclo/
├── readme.md                  este archivo
├── decisiones.md              registro fechado de lo que probamos y descartamos
├── historial.md               las versiones del proyecto, de la hipótesis al prototipo
├── .gitignore
├── netlify.toml               Netlify publica app/ tal cual (también en GitHub Pages)
├── datasets/                  diccionario y links de descarga (los CSV no se suben)
├── datasets_procesados/       las series que consume la app
├── diseno/                    referencias y prototipos por versión
├── prompts/                   prompts del LLM, versionados
├── codigo/                    scripts de extracción, cálculo y render
├── entregas/                  estado del proyecto en cada entrega
└── app/                       lo que se publica (GitHub Pages)
```
