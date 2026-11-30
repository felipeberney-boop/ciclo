# Historial de versiones

Cómo llegó CICLO de una hipótesis en un papel a un prototipo navegable. Cada punto de este historial
tiene su commit en el repositorio, fechado el día en que pasó.

> **Nota de método.** El repositorio se creó el 06/10/2026, al cerrar la Entrega 2. El historial de
> commits se reconstruyó a partir del registro de trabajo del equipo (`decisiones.md`), fechando cada
> commit en el día real del hito y agregando en él el material producido en ese momento. No es un
> historial capturado en vivo: es el registro del proyecto, declarado como tal.

---

## v0 · 25/08/2026 · Entrega 1

**Qué era.** Una hipótesis, un dataset elegido y un usuario genérico. Sin modelo y sin interfaz.

**Hipótesis.** Cruzar señales de pasarela con búsquedas online y consumo histórico para ubicar una
tendencia en su ciclo.

**Nota: 7,4.** La devolución pidió cinco cosas: usuaria concreta, IA que investigue sola, relaciones
entre líneas, ida y vuelta con imágenes, y fast fashion contra marcas grandes.

## v0.1 · 01/09/2026 · La unidad de análisis

El cambio conceptual más importante del proyecto. «Tendencia» no se puede contar: no existe esa columna
en ningún dataset. La unidad pasa a ser el **atributo** — un color, una estampa, un corte, un material —
porque es lo único que aparece a la vez en la pasarela, en la búsqueda y en el catálogo.

Todo lo que vino después depende de esta decisión.

## v0.2 · 08/09/2026 · Los primeros datasets eran sintéticos

Corrimos K-means y árboles de decisión sobre Zara 2018–22 y Mix de marcas 2025. Correlación máxima entre
variables numéricas: 0,099 y 0,018. El árbol predecía al 50,8 % contra una base de 50,2 %.

**Resultado negativo, documentado y conservado.** Los dos quedan como demostración de método. Está
declarado en la pantalla de Método de la app, no escondido.

## v0.3 · 15/09/2026 · Fuentes reales

Entran Vogue Runway (1,28 M de imágenes de pasarela), Google Trends web y Shopping, Reddit vía Arctic
Shift, H&M (31,8 M de transacciones), Amazon, Lyst, Launchmetrics, Zara y Wish.

También se documenta lo que **no** se pudo: Instagram no tiene serie histórica de hashtags a ningún
precio, TikTok Research API no acepta instituciones argentinas, Pinterest Trends es solo Enterprise.

## v0.4 · 22/09/2026 · El modelo

K-means con k=4 sobre 18 atributos. Se eligió contra regresión lineal y árbol de decisión porque no
tenemos etiquetas de etapa, y etiquetarlas a mano sería contestar la pregunta antes de hacerla.

Silhouette: 0,303 / 0,323 / **0,326** / 0,316 para k de 2 a 5.

**Un error corregido en esta versión.** Al agregar una tendencia nueva, el modelo se reentrenaba y la
tendencia nueva se volvía su propio grupo, renombrando todos los demás. Ahora se entrena sobre las filas
base y las nuevas se asignan al centroide más cercano.

## v0.5 · 23/09/2026 · Jeans por corte, y el jurado externo

Los jeans se separan en amplios, medios y ajustados. Agregados como «denim» no se ve nada, porque las
curvas se cancelan: los ajustados eran el 73 % de la búsqueda en 2012 y en 2025 es 55 / 22 / 23.

Se cargan 19 señales del informe anual de Lyst **sin meterlas al modelo**, para contrastarlo después.
Coinciden donde el modelo se la juega. No coinciden en calzado, que no medimos: es el agujero más
concreto que tenemos y está declarado.

## v1.0 · 05/10/2026 · Prototipo de la Entrega 2

**La regla del salmón.** Lo negro es medido, lo salmón es calculado o interpretado por un modelo. Rige
dentro de la app y dentro de la presentación.

**De baja a alta fidelidad.** Empezamos con wireframes esquemáticos y los reemplazamos por pantallas con
los gráficos dibujados a partir de los datos reales. Un esquema decide qué información entra; una
pantalla real permite además discutir si el dato se entiende.

**Dos prototipos navegables.** Escritorio (10 pantallas de 1440×900, 82 conexiones) y teléfono (las
mismas 10 a 393×852, 63 conexiones). El mobile no es el de escritorio achicado: siete secciones pasan a
cinco pestañas abajo, y en Consulta los botones son Cámara y Galería porque arrastrar un archivo en un
teléfono no existe.

**Presentación.** 20 láminas generadas por código, recortadas a 17 al ensayarla.

## v1.1 · 20/10/2026 · Netlify, Groq en vivo, el asistente y Diseñar por taxonomía

App oficial en Netlify con IA-5 en vivo y «Preguntar» (el LLM de la clase, con la API key de cada uno). K-means
sin 2025 y sin calzado (17 atributos). Estética de revista. Después, siete frentes: la entrada de tres
preguntas siempre, `señal()` como única fuente de color de estado, la taxonomía nueva (jean = pantalón +
denim), 35 materiales y detalles, combinaciones imposibles fuera, recomendación sólo con evidencia, el
contador de dato medido y la barra que acumula. Commits `d9f6c4f` a `e6a401a`; la versión anterior quedó en
`diseno/prototipos/versiones_de_la_app/app_2026-10-20_9035227.html`.

## v1.2 · 20/10/2026 · Cajas, procedencia sin color, dato prestado y «El ciclo»

Jeans reagrupados (mom y boyfriend a medios) y K-means recalculado, con nombres por asignación óptima. Toda
opción es una caja cerrada; el color es sólo la señal y la procedencia va en texto (medido, interpretado,
prestado); se retira la regla del salmón. Las hojas sin serie toman la de un pariente: 26 directo, 39 prestado,
63 sin dato. Dibujos para detalles y estampas que faltaban. Recorridos pasa a «El ciclo» (cuándo picó y cuánto
tardó en volver) y el gráfico arranca donde arranca el dato. Commits `9f842b8` a `aa99cf9` y siguientes; la
versión anterior quedó en `diseno/prototipos/versiones_de_la_app/app_2026-10-20_cc69c93.html`.

## v1.3 · 20/10/2026 · 65 series de búsqueda y el corte en 2024

Dos planes de Google Trends (70 términos, trench coat de ancla): entran 49 series nuevas a las 16 que había.
Todo el análisis corta en 2024 porque 2026 viene contaminado. Hojas con dato propio: 26 → 75.

## v1.4 · 20/10/2026 · Nombres de taller y el chat como herramienta de diseño

Materiales con nombre rioplatense, término de industria y qué es; la tabla de materiales corregida; Buzos y
Sweaters por separado; fuera los contadores; siluetas enteras; cuero y gamuza como color; los colores de
Tendencias explicados. Preguntar pasa a ser una herramienta: sabe qué estás diseñando, lee una imagen con CLIP,
trae el dato con su serie y termina en un cambio que se aplica con un botón.

## v1.5 · 21/10/2026 · El filtro de estación y por qué no hay calzado

Plan 3 de Google Trends (accesorios y calzado): no entra ninguno. Filtro nuevo de estación sobre todas las series:
caen capris, cashmere y wool coat. Toile confirmado como término equivocado. El calzado queda pendiente por la
pasarela (CLIP). 71 hojas con dato propio, 48 prestadas, 12 sin dato.

## v1.6 · 21/10/2026 · Calzado y accesorios en Diseñar, y todas las series en los gráficos

Calzado y Accesorios como prendas (13 dibujos nuevos); zapatillas, mocasines y tote con dato propio. El ciclo,
Tendencias y el recorrido pasan de 16 a 65 series, con filtro por grupo.

## v1.7 · 25/10/2026 · IA-5 en vivo en la app oficial

«Pedir lectura en vivo» deja de depender de Netlify: llama a Groq desde el navegador con la clave de cada uno, la
misma de «Preguntar». Prompt v4 (el peso en la búsqueda pasa a 2022→2024). Netlify queda pausado y señalado como
tal. La versión anterior quedó en `diseno/prototipos/versiones_de_la_app/app_2026-10-25_9a92475.html`.

## v1.8 · 26/10/2026 · El calzado en la pasarela

Cada estilo de calzado en Diseñar suma su línea de pasarela leída por CLIP, como interpretación y sin señal. Zapatillas
y botas texanas con su curva de 2010 a 2023; el resto, con el motivo por el que CLIP no puede medirlo. El chat pasa a
prompt v3 y deja de decir que no hay calzado. Zoe Dottori Greco deja el grupo. La versión anterior quedó en
`diseno/prototipos/versiones_de_la_app/app_2026-10-26_745a5aa.html`.

## v1.9 · 26/10/2026 · Auditoría: integridad, semáforo y celular

Una auditoría con Playwright en las once vistas, a 1400 y 393 px, en claro y en oscuro, y nueve frentes, cada uno con
su commit:

- **Fuera la portada vieja.** La marca CICLO llevaba a un menú de septiembre, sin calzado ni accesorios y sin salida.
  Ahora abre el cambio de perfil; la bajada y la firma pasan al gate y al colofón.
- **El calzado, contado como resultado.** Dos intentos (Google Trends y CLIP), estilo por estilo, en Diseñar y en Método.
- **El semáforo.** Que algo gane o pierda terreno va en negro; el color queda para Entrar, Esperar y Salir, con su
  palabra. En oscuro dejan de volver el lavanda, el rosa y el verde.
- **Integridad.** Retornos se calcula con la serie y la regla de El ciclo, hasta 2024 (lunares: cada 7 años, no 6).
  Tendencias muestra la etapa del K-means cuando existe. Cifras alineadas en Método y el pie. Los jeans por corte, hasta
  2024 y con el reagrupado.
- **CLIP en Preguntar** con el umbral de Buscar por imagen (0,35), bajadas con progreso y «El dato» completo.
- **Celular.** Gráficos legibles que se deslizan, El ciclo plegado (de 22.000 a 10.200 px), el menú entero a la vista.
- **Hojas sin dato.** Cuatro préstamos y las 24 estampas con definición: 74 medidas, 42 prestadas, 17 sin dato.
- **Capturas y documentación.** 16 capturas nuevas, reproducibles con `codigo/capturar_pantallas_de_la_app.js`.

Commits `64c25a9` a este. La versión anterior quedó en `diseno/prototipos/versiones_de_la_app/app_2026-10-26_d589243.html`.

## v1.10 · 27/10/2026 · La capa de uso

Navegar como una herramienta profesional, sin perder la revista. Encabezado fijo de una línea, menú en letra legible,
«Más» como panel de tarjetas con un dato y su fuente, menú a pantalla completa en el celular, tarjetas con esquinas,
línea de lectura y botón para volver arriba, Método en acordeón. Durante la entrada no se ve el menú. Referencia:
stytrix.com, sin su naranja (el color sigue siendo sólo la señal). Capturas regeneradas. La versión anterior quedó en
`diseno/prototipos/versiones_de_la_app/app_2026-10-27_7e5ebfd.html`. El mismo día, «▲ Gana presencia» pasa a verde
y «▼ Pierde presencia» a rojo (sólo la palabra y la flecha).

## v1.11 · 27/10/2026 · Como si Apple vendiera ropa

Iván Fardjoume, docente, seguía viendo la interfaz «muy IA» y nos pasó como referencia el sistema de diseño de Apple
publicado en shadcn.io (`diseno/referencias/`). La app y la presentación lo adaptan, sin su marca: tipografía del sistema, gris perla y tarjetas blancas, títulos centrados, un solo azul
para lo que se toca, siempre en claro. Diseñar funciona como un configurador. La versión anterior quedó en
`diseno/prototipos/versiones_de_la_app/app_2026-10-27_c639966_antes_de_apple.html`.

## v1.12 · 27/10/2026 · De Tendencias a Diseñar, en un clic

Cada cosa de Tendencias abre su ficha con un botón «Diseñar con este…» que entra a Diseñar con el atributo fijo y
pregunta sólo lo que falta. El link de Diseñar se puede compartir con su estado.

## v1.13 · 27/10/2026 · El chat contesta con lo más cercano

Prompt v4 de «Preguntar»: nunca inventa un dato y nunca se queda en el «no»; contesta con lo más cercano que sí está
medido, diciendo de dónde sale. Probado con seis preguntas reales, no alcanzó: la v5, el mismo día, ordena la respuesta,
trae ejemplos y recibe un ranking ya calculado de qué sube y qué cae. El chat recibe ahora los rankings y los colores por corte que antes no le llegaban.

## v1.14 · 27/10/2026 · La primera impresión

Ocho detalles vistos como un diseñador que entra por primera vez: el chat se activa en tres pasos, las tarjetas de
Tendencias sin jerga, la bajada que dice qué hacer, Diseñar con la primera decisión a la vista, Marcas y Método
ordenados, el K-means en tonos que no se confunden con la señal y la entrada centrada.

## v1.15 · 27/10/2026 · La hipótesis, cerrada

La última prueba que faltaba: si la pasarela adelanta a la búsqueda por temporada, de 3 a 18 meses. Preregistrada antes
de tener los datos, con 14 atributos: se rechaza. CICLO lee el presente; no anticipa. El estado completo de la
hipótesis está en `hipotesis.md`.

## v1.16 · 03/11/2026 · Del diseño al código, y la referencia de la cátedra

Para el criterio 4: un archivo de Figma de tres etapas (https://www.figma.com/design/4lvJEf2ZjBX87sXEySXqa7). Son el
diseño original, la devolución de la cátedra con la referencia y el sistema implementado, este último generado desde el
código con el MCP. El documento es `entregas/entrega_3/figma_a_codigo.md`. Se corrige la atribución del cambio a Apple:
la referencia la pasó Iván (el DESIGN.md de Apple en shadcn.io, guardado en `diseno/referencias/`); la adaptación es
nuestra. La app vuelve a publicarse también en Netlify.

## v1.17 · 04/11/2026 · La entrada por la decisión, primero en papel

Por la devolución de la Entrega 3, la primera pregunta deja de ser «¿trabajás para una marca o por tu cuenta?» y pasa a
ser «¿Qué estás por decidir?»: Qué diseñar, Qué producir o Si algo ya pasó. La categoría queda en una sola pregunta.
Primero salieron las trece pantallas en papel para corregir en clase (Figma, página 4, y
`entregas/entrega_4/disenos_en_papel/`), con cinco estilos de texto en vez de 24; el mismo día, la entrada nueva
quedó en la app, y las tarjetas de Tendencias muestran su señal. La versión anterior quedó en
`diseno/prototipos/versiones_de_la_app/app_2026-11-04_b330123_antes_de_la_decision.html`.

## v1.18 · 04/11/2026 · Los datos de un vistazo y cinco estilos de texto

Método abre con el esquema de qué datos se usan, con qué clave se cruzan y qué sale. La app pasa de 31 tamaños de letra
a cinco estilos (Título, Subtítulo, Dato, Cuerpo y Etiqueta), con un peso por tamaño, también en los gráficos.

## v1.19 · 04/11/2026 · Menos texto

Cada bloque de texto de las pantallas principales se clasificó en lo que decide, lo que aclara y lo que sobra. Lo que
aclara pasa a un «?» que se abre al tocarlo; lo que sobra se fue. La señal se ve con una sola línea de por qué.

## v1.20 · 04/11/2026 · Adiviná vos

La pirueta de la Entrega 4: una curva real hasta 2019, la persona dibuja cómo sigue y después ve lo que pasó, lo que
decía el cono de CICLO y lo que daba repetir el último valor. En las 65 series, el último valor gana 45 a 18.

## v1.21 · 04/11/2026 · «Más», con dos pantallas

El menú «Más» queda con Adiviná vos y Método. El modelo y Marcas se abren desde Método, y Retornos desde El ciclo. Los
links de antes siguen andando.

## v1.22 · 04/11/2026 · El papel, con todo el flujo

El PDF pasa a 14 hojas: la 13 es Adiviná vos, con la serie real de la remera. La 09 suma el link a Retornos, la 12 los
links a El modelo, a Marcas y a «Probalo vos», y el mapa del recorrido suma la caja 13. Las capturas del readme se
rehicieron con la app de hoy (`entregas/entrega_4/capturas/`).

## v1.23 · 04/11/2026 · Vuelve el vínculo, y la app sin la firma de la materia

La entrada por el objetivo («¿Qué estás por decidir?») se probó y se descartó: vuelven las tres preguntas de antes
(para quién, para una marca o por tu cuenta, la categoría), con todo lo que se hizo después. La app deja de nombrar la
materia, la facultad y los docentes. Se arregló la barra de Diseñar, que el cambio de «Más» había roto.

## v1.24 · 04/11/2026 · Un producto, no una entrega

Tendencias y la ficha muestran sólo datos medidos (fuera la paleta, la etapa estimada y el gráfico del catálogo
sintético). El modelo pone arriba lo que sirve para decidir y pliega el laboratorio del K-means. Fuera de la pantalla
los textos que le hablaban a quien evalúa, el estado interno del proyecto y las fuentes que no se usan. La presentación
de la Entrega 3 sale del sitio publicado. El papel vuelve a la entrada por el vínculo, sin las paletas.

## v1.25 · 10/11/2026 · El chat contesta primero

Por la devolución de la Entrega 3 (criterio 3, 5/10): la respuesta de «Preguntar» llega en tres partes con distinto
peso. Arriba, la conclusión en una frase; abajo, el dato que la sostiene; plegado, el detalle con las series. Se puede
dejar de leer en la primera línea. Prompt v7, probado con seis preguntas reales
(`datasets/pruebas/asistente_v7_respuestas.md`).

## v1.26 · 10/11/2026 · Cómo se arma una lectura

La pirueta de la Entrega 4, y la respuesta a «qué datos, para qué y cómo conviven». Método abre con siete pasos animados
que llevan a los jeans de los datos a la señal: entran pasarela y búsqueda, se vuelven cuatro números, el K-means los
agrupa, el grupo toma su etapa y el perfil la vuelve señal. Reemplaza al esquema estático. El modelo y Marcas salen de
la navegación.

## v1.27 · 10/11/2026 · La entrada, sin nada que sobre

Devolución de Cristian e Iván sobre la versión nueva. Fuera «tu elección anterior», que desnivelaba las tarjetas, y con
ella el botón «Continuar»: elegir una tarjeta avanza sola. Fuera el subrayado del nombre al pasar el mouse. «Volver» se
queda.

## v1.28 · 10/11/2026 · «Sólo estoy mirando»

La entrada se puede saltear. Debajo de las tarjetas, «Sólo estoy mirando →» lleva a Tendencias con un perfil general
(una marca contemporary), y Tendencias lo dice en lugar de «Tu perfil», con un link para elegir el propio.

## v1.29 · 10/11/2026 · Tendencias abre con curvas

Fuera el bloque oscuro de «qué gana y qué pierde terreno». En su lugar, lo primero de Tendencias son dos gráficos que se
dibujan solos: los tres atributos que más ganan y los tres que más pierden en la búsqueda mundial, 2016–2024, con el mismo
lenguaje que «Cómo se arma una lectura». Los «?» de toda la app pasan arriba a la derecha de su bloque y se abren como
tarjeta flotante.

## v1.30 · 10/11/2026 · «El brief»

La pirueta nueva, porque la devolución dijo que la anterior no era un juego. Cinco clientes piden un atributo real en un
momento preciso de su ciclo («necesito floral, pero que se esté vendiendo ya»). Cuatro cartas, movidas del oficio,
cambian los datos de los últimos años; el modelo vuelve a ubicar el atributo en vivo, la ficha se corre por la pista de
etapas y las curvas se estiran. Menos movidas, más estrellas; al final, los cinco briefs arman una colección. Reemplaza a
«Adiviná vos» en «Más», que sigue abriendo por su link.

## v1.31 · 10/11/2026 · Más curvas en Tendencias

El gráfico animado gustó y se queda. Pasa de tres a cinco atributos por lado, elegidos entre los que más se mueven con
serie propia y reconocibles para un diseñador. Sale el link al juego que estaba debajo.

## v1.32 · 10/11/2026 · «El brief», de nuevo: diseñar y enterarse si tuviste ojo

El juego de las cartas no funcionó: pedía leer curvas para jugar. El nuevo empieza con un encargo de una casa real
(«Loewe · Otoño 2028 · Un abrigo», con un look de su desfile en Vogue), se diseña en tres toques con las tarjetas de
Diseñar (forma, material, estampa) y el veredicto llega de a partes: un titular en lenguaje de moda, qué te sumó y qué te
restó, y al final el mismo look puntuado para tres casas.

## v1.33 · 10/11/2026 · Tendencias rota entre cinco lecturas

El gráfico animado deja de mostrar una sola cosa: rota, como la secuencia de Método, entre qué sube y qué baja, qué está
en su máximo, cuándo picó cada uno, lo que vuelve y uno contra otro. Todas animadas y todas con la misma serie. Al final
de Tendencias, un acceso discreto a «El brief».

## v1.34 · 10/11/2026 · Fotos de pasarela

Las tarjetas de Tendencias y de El ciclo pasan de ilustraciones a fotos reales de Vogue Runway, con diseñador, temporada
y año al pie. Cada foto la eligió CLIP en el corpus y la revisamos a ojo: 38 atributos tienen foto y los demás conservan
el dibujo. En los cortes, la silueta queda como etiqueta en la esquina de la foto.

## v1.35 · 10/11/2026 · Lo que vuelve, dicho como frase

«Lo que vuelve» muestra un atributo por pasada y lo cuenta con una frase: «Los lunares picaron en 2012. Volvieron a
picar en 2019. Entre una vuelta y la otra pasaron siete años.» El gráfico marca los dos picos y el tramo entre ellos,
y nada más. En «Cuándo picó cada uno» el año aparece una sola vez, al lado del punto. El jean skinny tiene foto.

## v1.36 · 10/11/2026 · El brief, con fotos en cada opción

Cada opción del juego (forma, material y estampa) muestra su look de Vogue Runway con el crédito al pie; la forma
conserva la silueta en la esquina. El veredicto repite la foto al lado de cada elección.

## v1.37 · 10/11/2026 · Uno contra otro, eligiendo vos

En «Uno contra otro» los nombres de las curvas se tocan y cambian el atributo; la rotación se frena hasta «Seguir».
Bouclé y popelina tienen foto.

## v1.38 · 10/11/2026 · Revisión

«Buscar por imagen» y «Preguntar» se juntan en «Revisión»: una sola pantalla para mostrarle a CICLO una imagen, una
pregunta o las dos. Lo que CLIP lee aparece en chips que se corrigen; cada atributo trae su señal, su frase y su curva,
y una devolución dice qué va y qué cambiarías, con el dato. Con clave de Groq la escribe el modelo (prompt v8); sin
clave, reglas fijas. El menú queda con cinco ítems.

## v1.39 · 10/11/2026 · El gate, más corto

«Sólo estoy mirando» queda sólo en la primera pregunta.

## v1.40 · 10/11/2026 · Las marcas, en los datos del modelo

El modelo recibe el ranking de Lyst por marca (calculado dentro de cada tramo, sin cruzar el corte de Q1-26), las
lecturas de ciclo de marcas y el catálogo de Zara de febrero de 2024.

## v1.41 · 10/11/2026 · Revisión lee colores

CLIP lee el color dominante de la imagen (los 10 colores de Diseñar, sólo si pasa 0,6) y lo muestra con su presencia
en la pasarela, como interpretación: el color describe, no recomienda.

## v1.42 · 10/11/2026 · Prompt v9

La respuesta arranca por lo que CICLO sí tiene sobre el tema; lo que falta, al final y en una frase. Puente para marcas
y cruces marca × prenda.

## v1.43 · 10/11/2026 · Cada prenda con sus materiales

En El brief, cada prenda ofrece sus propios materiales, con el algodón en todas; los abrigos de Diseñar suman algodón.

## v1.44 · 10/11/2026 · Tiza

La parte de IA se llama Tiza y se parte en dos: la mesa, grande, con lo que estás mirando (tu diseño, las curvas, las
fotos, el recorrido de una marca), y la conversación al costado. En el celular, la mesa arriba. Las imágenes se sueltan en
cualquier parte; sin clave, la mesa igual responde con datos.

## v1.45 · 16/11/2026 · El making of, corto

`app/presentacion/` vuelve: doce láminas de apoyo para la demo de la Entrega 4 (los datos, la IA, del diseño al
código y los links), sobre el making of del 03/11 y con el lienzo de la app de hoy. Guion de la demo en
`entregas/entrega_4/guion_demo.md`.

## v1.46 · 16/11/2026 · Lectura

La sección de IA se rehace como un solo hilo y se llama Lectura. La imagen que soltás es tu mensaje; la respuesta trae
adentro lo que leyó CLIP (chips que se corrigen), la curva que importa, los looks parecidos y la devolución. Una
pregunta por una marca trae su recorrido en Lyst adentro. Si Groq pide esperar, la respuesta cuenta los segundos y
reintenta sola. En Método, «Cómo se arma una lectura» pasa a «Cómo se arma una señal».

## v1.47 · 16/11/2026 · Preguntale a CICLO

«Lectura» no decía que es un chat con el que se conversa. La sección pasa a llamarse **Preguntale a CICLO** en el
título y **Preguntar** en el menú, en la app, el readme y el racional. `#preguntar` la abre; los links viejos siguen
andando.

## v1.48 · 16/11/2026 · El making of, como giros

La presentación de la Entrega 4 pasa de doce láminas a seis: los datos, el system prompt, el prototipo original, «Muy
IA», cómo quedó y los links. Cada una cuenta un giro con el antes y el después enfrentados; las citas son las
correcciones de oficio de Felipe (el jean es un material, el jersey es tela de remera, «CICLO se va a publicar»).
El mismo día suma una séptima, a pedido de Felipe: la pirueta, «El brief», con su giro (de «Cómo se arma una lectura» y
el juego de cartas al encargo y el veredicto).

## v1.49 · 17/11/2026 · Las marcas, de un vistazo

Después de la Entrega 4. El recorrido de una marca en Preguntale a CICLO se rehace: el puesto de hoy en grande, una
frase, y el corte de Q1-26 como dos paneles que ninguna línea cruza; los trimestres fuera del top 20, en una franja
aparte. Zara, que no está en Lyst, muestra su catálogo con el mismo lenguaje.

## v1.50 · 17/11/2026 · Método contiene el racional

Método arranca igual («Cómo se arma una señal») y sigue con el racional resumido en seis partes: el problema, la
hipótesis con sus límites, lo que usamos, el modelo, lo que probamos y descartamos (ahí va Instagram) y las decisiones
de diseño, con un link visible al racional completo.

## v1.51 · 17/11/2026 · El modelo y sus tokens, a la vista

Cada respuesta escrita de Preguntale a CICLO dice al pie qué modelo contestó, por qué API y cuántos tokens usó esa
consulta, con los números que devuelve Groq.

## v1.52 · 17/11/2026 · Impronta: los gráficos son la imagen

Con la gramática de 032c (escala y recorte, no color), el gráfico que rota en Tendencias pasa a ser la imagen de la app:
a sangre, primero en Preguntale a CICLO (donde tocar una curva pregunta por ella), en El ciclo (abre en «Lo que vuelve»)
y en la entrada. Esas tres pantallas pasan a blanco, bordes duros y etiquetas chicas en mayúsculas; la respuesta va sin
tarjeta, con el gráfico de borde a borde. Se eligió entre tres propuestas renderizadas (`diseno/propuestas/`).

## v1.53 · 17/11/2026 · Vuelta atrás

La «Impronta» de la v1.52 no gustó (el mismo gráfico repetido en la entrada y en Preguntar no es identidad) y se
revierte el mismo día. La app vuelve al lenguaje de la v1.51.

## v1.54 · 17/11/2026 · Acerca de

La sección «Método» se llama «Acerca de», como en cualquier sitio: qué es CICLO, de dónde salen los datos y cómo se
hizo.

## v1.55 · 17/11/2026 · La letra de la moda

La identidad, por la tipografía: Bodoni Moda, la letra de las revistas de moda, en los títulos, los números que deciden,
el logotipo (con un aro de cinco puntos, las cinco etapas) y los créditos de las fotos. Botones, colores y gráficos, igual.

## v1.56 · 17/11/2026 · Reddit de hombres

La capa de redes deja de ser sólo de mujeres: r/malefashionadvice (581.184 posts, 2012–2025) entra como serie aparte,
con la misma regla, en El ciclo y en la ficha. Acerca de dice qué mide esa capa y qué queda afuera.

## v1.57 · 17/11/2026 · La fuente de cada número

Al pasar el mouse por un número medido (o al tocarlo en el celular) aparecen su fuente, su período y cuántas
observaciones tiene. Nada fijo en la pantalla.

## v1.58 · 17/11/2026 · La entrada, partida en dos

La entrada deja de ser tres cajitas en una pantalla vacía: la pregunta de un lado y, del otro, a sangre y separado por un
filete, un gráfico nuestro que cambia en cada paso (qué gana terreno, cuándo picó cada uno, lo que vuelve). En el
celular, el gráfico arriba.

## v1.59 · 17/11/2026 · Acerca de, en orden

Acerca de se rehace: qué es CICLO en una frase, cómo se arma una señal, los datos y el modelo como diagramas, la
hipótesis y sus límites, las decisiones de diseño y el link al racional; un solo patrón (párrafo o dibujo, y un «Ver
más» igual en todas). Lo que se probó y no entró sale de la app y pasa al racional.

## v1.60 · 17/11/2026 · Cinco estilos

De vuelta a los cinco estilos de texto (título, subtítulo y dato en Bodoni; cuerpo y etiqueta en la letra del sistema)
y sin cursiva, que se leía mal.

## v1.61 · 17/11/2026 · La entrada, una portada de fotos

El gráfico de la entrada sale (era el mismo gráfico en los tres pasos y otra vez en Tendencias). En su lugar, fotos de
pasarela de Vogue Runway a pantalla completa, corriendo solas, con la pregunta encima en Bodoni liviana, como una
portada de i-D. Las fotos responden a lo que se contesta: variadas, después del público elegido, después de casas con
escala o independientes, y en el último paso las de la escala que se señala. En el celular, las fotos arriba y la
pregunta abajo.

## v1.62 · 17/11/2026 · Fina y derecha

La letra se aliviana, como en Vogue Runway, Saint Laurent o Celine: la Bodoni pasa a 400 en todos lados, el título va
más grande (64 px, 40 en el celular) con el corte de display y el tracking cerrado, y nada queda en negrita. Siguen
siendo cinco estilos; la entrada usa el mismo título.

## v1.63 · 17/11/2026 · Las capas, sobre el dato

El gráfico de capas aparece sólo con tres capas o más; con una o dos, cada capa va en su franja (su área, su pico y
dónde está hoy). La procedencia se explora sobre la curva: al pasar el mouse o tocar una capa, se destaca y dice su
fuente, su período y sus observaciones. La leyenda deja de ser una fila de cajas.

## v1.64 · 17/11/2026 · El brief, quince casas

El brief pasa de 6 encargos a 15 casas: siete de lujo, cinco contemporary y tres de fast fashion, de las marcas del
índice de Lyst, cada una con su foto de pasarela (o una de referencia, dicha como tal, si la casa no desfila).

## v1.65 · 17/11/2026 · Reddit para 36 atributos más

Se bajaron todos los títulos de r/femalefashionadvice (2012–2025) y se contaron 52 términos nuevos en los dos subreddits.
Los atributos de El ciclo con tres capas o más pasan de 16 a 31; los que sólo tienen búsqueda, de 49 a 15.

## v1.66 · 17/11/2026 · Acerca de, sección por sección

Cada sección de Acerca de se abre tocando su título y despliega su texto completo; todas igual y todas cerradas al
llegar, con el adelanto (párrafo o diagrama) siempre a la vista.

## v1.67 · 17/11/2026 · La vibe de la entrada, en toda la web

Lo que Felipe quería desde las referencias (i-D, Vogue Runway): la web entera con el aire de la entrada. Fondo blanco,
títulos grandes en Bodoni liviana y a la izquierda, una fila de looks de pasarela a sangre debajo del título de cada
sección, y las tarjetas de Tendencias como fotos altas, sin caja.

## v1.68 · 18/11/2026 · La pasarela corregida

Vogue dejó de etiquetar los looks desde 2022, y la serie de pasarela caía por falta de etiquetas, no por la moda. 2022 y
2023 ahora los lee un clasificador CLIP entrenado con las etiquetas de 2010–2021, sobre todos los looks. El K-means se
recalculó: cambian 15 de las 17 etapas (casi todo lo saturado pasa a pico; jeans amplios y cargo, a en ascenso; ninguno
queda en retorno). La validación contra Reddit, Shopping y Amazon se sigue sosteniendo con los grupos nuevos.

## v1.69 · 18/11/2026 · De dónde viene cada dato

Al pasar el mouse (o tocar) por cualquier fuente —una curva, la leyenda, el diagrama de Acerca de, el pie, un número
medido— aparece su ficha: de dónde viene, cómo lo procesamos y qué sacamos de ese dato.

## v1.70 · 18/11/2026 · Sin fotos negras en Preguntar

Las fotos de Preguntar se ponían en negro porque el chat se reescribía entero en cada cambio y volvía a crear todas las
imágenes. Ahora cada mensaje se actualiza sólo si cambió, las fotos ya cargadas se conservan, y mientras una foto baja se
ve una placa con brillo en vez del fondo negro.

## v1.71 · 18/11/2026 · Qué modelo contesta y cuántos tokens

En Preguntar se ve siempre, debajo de la caja, qué modelo contesta, por qué API y cuántos tokens lleva la conversación,
con un detalle que se despliega. Y cada respuesta dice quién la hizo: el modelo de lenguaje (con sus tokens), CLIP o las
reglas de CICLO.

## v1.72 · 18/11/2026 · Cada pantalla con su tratamiento

La banda de fotos que se mueve queda sólo en Tendencias («qué se está moviendo») y en la entrada. El ciclo muestra una
línea de tiempo de fotos con huecos donde el atributo desapareció; Diseñar suma tus elecciones en una composición al
costado; Preguntar arranca con una sola foto y una invitación a sumar tu diseño; Acerca de, con una pared de miniaturas
del corpus. Y las fotos piden siempre el mismo tamaño, así cargan rápido.

## v1.73 · 18/11/2026 · Diseñar, con fotos

Cada prenda y cada tipo con foto propia se muestran como en Tendencias: la foto de pasarela y la silueta como etiqueta en
la esquina. «Tu look hasta ahora» sale como panel suelto: las elecciones quedan en la barra de abajo, cada una con su foto.

## v1.74 · 18/11/2026 · La pasarela llega a 2025

Con 20.000 looks por año de 2024 y 2025 leídos con CLIP, la pasarela de 12 de los 13 atributos de El ciclo llega a 2025
(lunares queda en 2023: su margen de error era grande). Va punteada y marcada como leída con CLIP. El modelo sigue con la
pasarela hasta 2023; las etapas no cambian.

## v1.75 · 18/11/2026 · El ciclo, en movimiento

El ciclo abre con todos los atributos a la vez sobre un eje de 2004 a 2024: cada foto en el año de su pico, subiendo y
bajando con su búsqueda medida mientras un cursor recorre los veinte años en veinte segundos. Tocar una foto abre ese
atributo.

## v1.76 · 18/11/2026 · Preguntar, con aire

La foto de Preguntar cambia sola entre casas distintas; «Sumá tu diseño» queda en una línea; sale el texto que explicaba
lo que ya se entiende.

## v1.77 · 18/11/2026 · Acerca de, que rota

La apertura de Acerca de rota como los gráficos de Tendencias: la pared de miniaturas del corpus, el diagrama de las
fuentes y el del modelo, nueve segundos cada uno.

## v1.78 · 18/11/2026 · El brief, con racha

El brief tiene algo que perder: una racha de briefs clavados (7/10 o más) que se corta si fallás. El veredicto llega por
partes —el puntaje grande, la racha, el porqué, las tres casas— y cierra con una frase para contar: «Mi look: 8/10 para
Prada, 6/10 para COS, 3/10 para Zara», con un botón para copiarla.

## v1.79 · 24/11/2026 · Rediseño A: la letra y el sistema

Después de la devolución de la Entrega 4 (6/10). La Bodoni queda sólo en el logo; todo lo demás vuelve a la letra del
sistema de Apple. Una escala fija (H1, H2, H3, H4, párrafo, etiqueta, dato) con nada que se lea bajo 16 px, y una paleta
por rol: el azul es sólo lo que se toca, los links van subrayados y los botones se ven como botones.

## v1.80 · 24/11/2026 · Rediseño B y C: el home, el proyecto y el menú

La app ya no abre con preguntas: abre en un home con una serie de pasarela que corre, qué es CICLO, cómo funciona, de
dónde salen los datos (con período y cada cuánto se actualizaría) y qué obtenés con y sin proyecto. Al final, «Crear tu
proyecto»: nombre, email y las tres preguntas en una sola pantalla, cada una con lo que cambia; se guarda en el navegador.
El menú pierde «Más» (Mis ciclos · Diseñar · Explorar ciclos · Preguntar · El brief · Acerca de) y «Cambiar perfil» pasa a
ser un avatar con iniciales: Mis proyectos · Mi perfil · Salir.

## v1.81 · 24/11/2026 · Rediseño D: Mis ciclos

Tendencias pasa a ser Mis ciclos, la herramienta. Los 65 atributos con datos, agrupados en Entrar, Esperar y Salir para tu
proyecto, con el Reddit de tu público; una barra pegada arriba para buscar y filtrar por categoría; y una vista Gráfica con
un gráfico por vez y su conclusión: «Gana y pierde terreno», con eje de 0 a 100, y «Cuándo picó cada uno», una línea de
tiempo con años.

## v1.82 · 24/11/2026 · Mis ciclos y Explorar, distintos; el home, de cero

Desde Mis ciclos, cada atributo abre la ficha del proyecto (sólo el Reddit de su público, su señal y su ventana);
Explorar muestra lo mismo para todos, sin señal. Cada fuente dice de qué país es. Y el home se rehace: una foto de
pasarela por idea, una idea por pantalla que aparece con el scroll, y un cierre limpio para crear el proyecto.

## v1.83 · 24/11/2026 · Preguntar, con la IA andando

«Preguntale a CICLO» contesta con un modelo de lenguaje sin que haya que pegar una clave: una función de Netlify la pone, desde
una variable de entorno. Con el hilo vacío se ven dos ejemplos de conversación, calculados con los datos del momento.

## v1.84 · 24/11/2026 · Explorar ciclos, corto

El ciclo pasa a ser Explorar ciclos, la parte informativa, sin proyecto: filtros y tarjetas para elegir, el recorrido del
atributo elegido y los tres jeans por corte. Sale el resto.

## v1.85 · 24/11/2026 · El brief, centrado

El brief vuelve a una columna centrada, sin la tira de lo elegido y con temporadas de 2025, el último año con datos.

## v1.86 · 24/11/2026 · La ficha que no predice, y Acerca de corto

La ficha de cada atributo dice a la vista qué es la etapa, qué es lo punteado y qué es el 100. Acerca de pasa a ocho partes
de una línea que se abren con «+», con dos nuevas: de dónde es cada dato y qué se guarda en tu navegador.

## v1.87 · 24/11/2026 · El texto, releído

Cada línea de la app, releída: lo que no explica un dato ni ayuda a decidir, sale. La lista de lo que salió y lo que se
reescribió está en `entregas/entrega_4/texto_que_sale.md`.

## v1.88 · 24/11/2026 · Vuelta K: el home define, Mis ciclos en dos secciones, Explorar con buscador

El home abre con qué es, para quién y qué te da, y avisa que se baja; los botones quedan al final. Mis ciclos son dos
secciones a la vista: qué gana y qué pierde terreno, y Mis tendencias. El buscador y las categorías pasan a Explorar, que
muestra el recorrido de cualquier atributo con un selector; salen los gráficos de jeans por corte y todo lo que estaba
oculto. La franja de fuentes queda sólo en el home. El brief va a 2024 y su encabezado tiene jerarquía. El recorrido del
readme se rehízo con el flujo nuevo.

## v1.89 · 24/11/2026 · Vuelta L: el título, Mis ciclos más corto y las fotos que faltaban

El home dice «Cuándo entrar en una tendencia, y cuándo salir.». Mis ciclos achica la gráfica y dice con qué está hecha
(Google mundial, igual para todos los proyectos), y las fotos llegan sin bajar. 15 atributos más tienen foto de pasarela
(63 de 65). Explorar termina en el recorrido. Acerca de y el botón de El brief, ajustados; el racional, al día.

## v2.8 · 30/11/2026 · Vuelta AI: la barrita dice todo

En Mis ciclos cada tendencia muestra dos cosas: cuánto se busca en el último dato (la barrita y su número) y cuándo fue
su máximo (el año en gris y el punto vacío en la línea); 2022 ya no aparece. El racional queda en seis láminas, con el
chat animado sobre una respuesta real. Una recorrida completa como usuario, con y sin proyecto, arregló lo chico y dejó
una lista de lo que hay que rediseñar.

## v2.7 · 30/11/2026 · Vuelta AH: lo mínimo

Mis ciclos queda con lo mínimo: cada fila de la tablita es un número, un nombre y una barrita hasta el % del último dato,
y las tarjetas sólo muestran la búsqueda. El racional vuelve al formato del 16/11: siete láminas con capturas grandes y
muy poco texto, entre ellas una pregunta real respondida por el modelo.

## v2.6 · 30/11/2026 · Vuelta AG: los hitos

La presentación del racional suma una lámina con los tres hitos que dieron forma a la versión final (octubre: CICLO no
predice; 24/11: el rediseño; 29–30/11: tus ciclos), con quién los impulsó, y su lámina de datos es el mismo cuadro de
fuentes de Acerca de. Quedan doce láminas.

## v2.5 · 30/11/2026 · Vuelta AF: el racional, dentro de la app

Mis ciclos muestra una sola columna, «de su máximo», y la (i) de la búsqueda se lee en tres renglones simples. El
racional se presenta desde la app: Acerca de → «Leer el racional» abre doce láminas con notas, que cubren el racional de
la consigna y los criterios 2, 3 y 4.

## v2.4 · 30/11/2026 · Vuelta AE: los datos son de 2024, no de hoy

Nada que venga de los datos dice «hoy» ni «ahora»: la tablita de Mis ciclos dice ÚLTIMO DATO, las tarjetas «último dato
86 % · récord 2016» y las reglas de Preguntar nombran el año. El asistente de Groq tiene la misma regla (prompt v10).

## v2.3 · 30/11/2026 · Vuelta AD: los gráficos se leen solos

La leyenda de Mis ciclos pasa a ser una tablita con puesto, nombre, % de hoy y año del récord, y el orden se ve en el
gráfico: colores por puesto y el número al final de cada línea. Salen las frases de conclusión; la línea de arriba trae
un ejemplo armado con los datos. El bloque tiene menos palabras que antes de la vuelta AB.

## v2.2 · 30/11/2026 · Vuelta AC: fotos limpias y Preguntar que no se traba

Las fotos ya no tienen el crédito escrito encima: queda en el título de la imagen. Preguntar tiene ejemplos que CICLO sí
puede contestar, y si Groq no responde en 12 segundos, no tiene cupo o no hay red, contestan por escrito las reglas de
CICLO, sin errores a la vista. Lo que CICLO no tiene lo dice y propone algo parecido.

## v2.1 · 30/11/2026 · Vuelta AB: hoy y récord

Los porcentajes se dicen con palabras: «Hoy 86 % · récord en 2016» en vez de «58 % → 86 %», con el récord marcado en la
línea con un punto vacío y hoy con uno lleno. La línea de arriba dice qué es 100 % y 50 %, y la (i) explica para una
persona por qué no hay cantidades y por qué se compara con las búsquedas de moda. Acerca de tiene una fila por cada
fuente que se ve en la app.

## v2.0 · 30/11/2026 · Vuelta AA: un solo cartel por vez

Pasar el mouse ya no abre cajas de texto: en Mis ciclos sólo resalta la línea, y en los gráficos de la ficha y de Explorar
dice dos renglones. La fuente de cada dato se abre con su (i), en tres renglones; el detalle largo pasó a Acerca de, al
racional y a las preguntas probables. Reddit se lee igual que Google, en % de su año récord. Las tarjetas muestran tres
datos como máximo y cada grupo de Mis tendencias empieza con una línea del color de su señal.

## v1.99 · 30/11/2026 · Vuelta Z: en % de su récord y con datos del proyecto

Mis ciclos se lee en porcentaje de su año récord («58 % → 86 %», «2022: 58 % de su año récord (2016)»), cada línea con su
color y sólo el título en el de la señal. La leyenda suma el Reddit del público y, en fast fashion, el catálogo de Zara
de febrero de 2024; debajo del proyecto, las marcas de referencia del sector con su puesto en Lyst. Explorar arranca en
2010 y sólo ofrece «ver desde 2004» si hay datos antes; buscar una sola tarjeta cambia el recorrido. Las preguntas
probables tienen una tabla de todas las fuentes.

## v1.98 · 30/11/2026 · Vuelta Y: los gráficos del proyecto, y el texto para cualquiera

«Para entrar» y «Para salir» salen de las tarjetas Entrar y Salir de tu proyecto, en el color de la señal, dentro de un
bloque gris «Tu proyecto» con el nombre, las opciones y una línea que dice qué filtra. Para que cambien con el tipo de
marca, los 52 atributos sin pasarela tienen ahora una etapa calculada con su búsqueda, y decide la misma regla que en el
K-means. El texto dice «cuánto se buscó cada tendencia», «su año más buscado» y «50 → 100», con una frase por atributo.

## v1.97 · 30/11/2026 · Vuelta X: Gana arriba, Pierde abajo

Mis ciclos vuelve a la propuesta original de Cristian: debajo del proyecto, «Gana terreno» y justo abajo «Pierde
terreno», compactos y con el formato de la vuelta W; una sola línea de fuente, y enseguida Mis tendencias. Salen los
gráficos arriba de cada grupo y «Uno contra otro». En 1440×900 se ven el título, el proyecto, los dos gráficos y el
título «Mis tendencias»: si no entran, los gráficos se achican hasta 150 px.

## v1.96 · 30/11/2026 · Vuelta W: un solo formato de gráfico, junto a su grupo

Responde a la devolución de Iván del 30/11. En Mis ciclos se va la columna lateral: la barra del proyecto queda pegada
debajo del menú y cada grupo lleva su gráfico arriba (Entrar, «Gana terreno»; Esperar, «Uno contra otro»; Salir,
«Pierde terreno»). Los tres tienen el mismo formato: líneas de 2010 a 2024, el mismo alto y ancho, la leyenda a la
derecha, los mismos colores, el título y una conclusión. Una sola línea de fuente, verificada contra cómo se arma la
serie. El resto de la app queda en espera de la respuesta de Iván, con la lista de lo que choca en `decisiones.md`.

## v1.95 · 29/11/2026 · Vuelta V: lo mínimo necesario

Mis ciclos queda con lo que pidió la devolución: título, dato, una conclusión de una línea por gráfico y de dónde sale el
dato. Gana y Pierde terreno son más grandes y vuelve «Uno contra otro», con dos atributos cualquiera elegidos con un
buscador y el año en que se cruzan. Sale todo lo de la vuelta U («Cómo se lee», la línea de tiempo) y queda una sola
línea de fuente con su (i). En el home, las fuentes que comprueban pasan de párrafo a fichas. En Explorar, Preguntar,
Diseñar y El brief sale el texto que no era título, dato, conclusión ni fuente.

## v1.94 · 29/11/2026 · Vuelta U: Mis ciclos como pidió la devolución, y la presentación del martes

Mis ciclos cumple la sección D de la devolución. Cada gráfico tiene su conclusión escrita en una frase y calculada, y
«Cómo se lee» queda abierto: qué es un punto, verificado contra cómo se arma la serie. «Cuándo picó cada uno» vuelve
como línea de tiempo de verdad, con los años en el eje, los atributos de tu proyecto por señal y la ventana de tu
sector. «Tu ventana» sale de la columna; el cono sigue en la ficha. Para la presentación del 01/12: un guion de 15
minutos, las diez preguntas probables con su respuesta y el making of al día con la app de hoy.

## v1.93 · 29/11/2026 · Vuelta T: «Tu ventana» y un plan B sin red

En la columna de Mis ciclos, «En foco» y «Tu proyecto en 65» dejan su lugar a «Tu ventana». Toma la búsqueda de la tarjeta
que mirás y le suma el cono medido hasta el año en que decide tu sector, con una oración en números. Fast fashion ve un
cono corto hasta 2026 y un diseñador emergente uno largo hasta 2030. Una línea explica por qué Gana / Pierde no suma lo
mismo que Entrar / Esperar / Salir: la señal suma la etapa del K-means y el tipo de marca; Reddit no entra. El nombre del
proyecto ya no se corta adentro de una opción. Y para presentar sin red, un script baja las fotos de la demo a una
carpeta que no se publica, y `?offline=1` las usa.

## v1.92 · 29/11/2026 · Vuelta R: la columna de Mis ciclos completa, antes de presentar

Mis ciclos tiene una columna lateral del alto de la pantalla: Gana / Pierde, «En foco» (la línea de cualquier tarjeta, con
hover, teclado o el grupo en pantalla) y «Tu proyecto en 65», una barra que baja a cada grupo con scrollspy; en el
celular, pestañas «Gana · Pierde» en el carrusel. Explorar dice «Cambiar» al lado del nombre del recorrido y suma «Probá
también». Lo que se toca, se nota (cinco ajustes de affordance). «Publicar la app» deja de fallar una de cada tres veces
(dos jobs). Antes, en las vueltas O a S del 24/11: el layout C y el título «Qué diseñar. Y cuándo.», la columna lateral
con tarjeta y línea de la mano, y el texto de relleno afuera.

## v1.91 · 24/11/2026 · Vuelta N: tarjetas firmes, «¿Lo viste venir?» y Tu archivo

Las tarjetas ya no se desarman (un valor largo aplastaba la etiqueta) y los atributos sin foto van al final. Explorar
muestra el look entero en tarjetas verticales y su selector es un panel con buscador. La fuente de los gráficos, en una
línea. El brief suma «¿Lo viste venir?» y un premio: piezas de archivo (16 looks icónicos del corpus) que se juntan en Tu
archivo. Mis ciclos muestra dos filas por grupo y la ficha pone la señal antes de la acción.

## v1.90 · 24/11/2026 · Vuelta M: qué diseñar y cuándo, una grilla y fotos en Diseñar

El home dice «Qué corte, qué estampa, qué color. Y cuándo.» y va directo a cómo funciona. Mis ciclos muestra sólo el
proyecto, los dos gráficos chicos lado a lado y un gancho a El brief con el próximo encargo. Explorar se llama «Explorar
las tendencias del mundo» y el título del recorrido es el selector. Una grilla de 12/8/4 columnas alinea las nueve
pantallas (`?grilla` la muestra). El veredicto de El brief, centrado; tres ideas de archivo, en mockups. 53 opciones de
Diseñar con foto. Los cinco tropiezos más grandes de dos recorridos de usuaria, arreglados.

## Presentación · Entrega 3

Una sola presentación, la web: https://felipeberney-boop.github.io/ciclo/presentacion/ (código en `app/presentacion/`).

**Entrega 3 (03/11).** 19 láminas en el orden de los criterios: la hipótesis ajustada (2 min), los datos (3: fuentes,
cálculos, calculado contra inferido y los límites, con el corte en 2024 y el calzado de ejemplo), la IA (3: el system
prompt entero en pantalla, qué recibe y qué devuelve), de Figma al código (3: con los cinco pares) y la demo (4, con el
QR). Mismo diseño que el making of; deja de llamarse así. La versión anterior quedó en
`diseno/prototipos/versiones_de_la_presentacion/presentacion_2026-11-03_abd5939_making_of.html`.

**Making of (27/10).** 28 láminas alrededor de tres preguntas (¿se puede predecir?, ¿qué se puede medir?, ¿cómo lo usa
un diseñador?), con las citas textuales del ida y vuelta, cómo pedir, el pipeline, el rol de la IA, los commits por
día, la prueba con Reddit, la demo y el cierre. Notas del orador con la tecla N; cada lámina tiene su link (`#trench`, `#semaforo`…). La
versión anterior quedó en `diseno/prototipos/versiones_de_la_presentacion/`.

El 26/10 también se armaron 22 láminas en Figma Slides y un prototipo navegable en Figma. El 27/10 salen del
repositorio: la referencia de la cátedra es una página web, y el prototipo de Figma ya no coincidía con la app. El
prototipo navegable es la app publicada.

---

## Lo que falta para la Entrega 4 (17/11)

- Corregir las pantallas en papel en clase y pasar las correcciones a la app.
- Renombrar el sitio de Netlify (`ciclo-udesa` → por ejemplo `ciclo-moda`): lo tiene que autorizar Felipe.
- Leer el racional (`entregas/entrega_4/racional.md`) antes de entregarlo: la tabla de autoría ya cita las
  conversaciones, sin nada «a confirmar».
- Probar en vivo los prompts nuevos (`prompt_lectura_recomendacion_v5.md`, `prompt_asistente_v6.md`).
- Separar pasarela y venta por género. Vogue y los agregados de H&M no traen esa columna; está declarado
  como límite en la pantalla de Método, no simulado.

---

## Dónde ver cada versión

| | |
|---|---|
| Registro de decisiones, fechado | `decisiones.md` |
| Entrega 1 | `entregas/entrega_1/` |
| Entrega 2 | `entregas/entrega_2/` |
| Entrega 3 | `entregas/entrega_3/` (Del diseño al código, el guion, el recorrido con la entrada de antes) |
| Entrega 4 | `entregas/entrega_4/` (las pantallas en papel y el recorrido con la entrada nueva) |
| App funcionando | `app/index.html`; las versiones anteriores, en `diseno/prototipos/versiones_de_la_app/` |
| Presentación | `app/presentacion/`; las versiones anteriores, en `diseno/prototipos/versiones_de_la_presentacion/` |
| Prompts versionados | `prompts/` |
