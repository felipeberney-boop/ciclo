# Decisiones

Registro fechado de lo que probamos, lo que descartamos y por qué.

---

## 2026-08-25 · Entrega 1

Hipótesis original: «Al cruzar señales tempranas provenientes de los desfiles con el crecimiento de
búsquedas online y datos históricos de consumo, sería posible identificar en qué etapa de su ciclo se
encuentra una tendencia».

Aprobada con 7,4. Lo que pidió la devolución y fuimos incorporando:

- La usuaria tenía que dejar de ser genérica: pasó a ser una forecaster independiente multi-cliente.
- Ida y vuelta con imágenes de prendas (hoy es la pantalla de Consulta, IA-6).
- Rastrear fast fashion contra marcas grandes.
- Referentes de UX menos obvios (Tagwalk).

## 2026-09-01 · La unidad de análisis

**Problema.** «Tendencia» no se puede contar. No hay una columna «tendencia» en ningún dataset.

**Decisión.** La unidad de análisis pasa a ser el **atributo**: un color, una estampa, un corte, un
material. Es lo único que aparece a la vez en la pasarela, en la búsqueda y en el catálogo.

## 2026-09-08 · Los tres datasets iniciales son sintéticos

**Qué probamos.** K-means y árboles de decisión sobre Zara 2018–22 (660 productos) y Mix de marcas 2025
(2.176 productos).

**Qué encontramos.** Correlación máxima entre variables numéricas: 0,099 en Zara y 0,018 en Mix. El
75,4 % del Mix comparte la misma fecha. El árbol de decisión predice al 50,8 % contra una base de 50,2 %:
no predice nada.

**Decisión.** Los dos quedan como demostración de método, no como fuente de conclusiones. Hay que salir
a buscar datos reales. Queda declarado en la pantalla de Método.

## 2026-09-15 · Reformulación de la hipótesis

**Hallazgo.** En Zara 2018–22 los atributos no varían por año (estampa×año p=0,37) pero sí por mes y muy
fuerte (estampa×mes chi²=832,9, p≈1,8e-139). Las estampas de nicho aparecen en un solo mes y se repiten
los cinco años: rayas solo en octubre, corazones solo en febrero, floral solo en junio.

**Decisión.** La huella del ciclo está en la **estructura del catálogo** —amplitud de paleta, aparición
de la versión barata, liquidación transversal— y se lee en un solo corte, sin serie temporal. Métrica
nueva: «meses con presencia sobre 60», el gemelo temporal de «cuántos colores tolera».

## 2026-09-15 · Las capas que faltaban

**Pasarela: resuelta.** `traopia/vogue-runway` en HuggingFace. 1,28 M de imágenes con diseñador,
temporada, año, ciudad y tags. El parquet de metadata pesa 99 MB, sin imágenes.

**Redes: parcialmente.** No existe dataset público con eje temporal. La armamos con Reddit vía Arctic
Shift (Pushshift está muerto). Pinterest y TikTok piden sesión iniciada.

**Instagram: descartado.** No existe serie histórica de hashtags a ningún precio. Sacaron la pestaña
cronológica en 2022 y limitaron a 5 hashtags por post en diciembre de 2025: el volumen de hashtag es
una señal que se degrada sola. Es un resultado negativo documentado.

**También descartados:** TikTok Research API (requiere institución en EE.UU./EEE/UK/Canadá/Suiza/Brasil,
Argentina no califica), Pinterest Trends API (solo agencias y Enterprise), pytrends (archivada en abril 2025).

## 2026-09-22 · La deriva de Google Trends

**Problema.** 33 de los 35 términos del mundo tocan su máximo histórico en el mismo mes: abril de 2026.
Incluso búsquedas sin relación entre sí. Sin corregirlo, todo parece estar en su pico.

**Decisión.** Es un salto en la medición de Google, no en la moda. Se detrenda cada término por la media
de los 35 de ese año y se excluye enero–septiembre de 2026 entero.

## 2026-09-22 · El modelo: por qué K-means y por qué k=4

**Qué probamos.** Regresión lineal, árbol de decisión y K-means, los tres modelos que vimos en clase.

**Por qué K-means.** No tenemos etiquetas de etapa. Etiquetarlas a mano sería contestar la pregunta
antes de hacerla. El no supervisado agrupa lo que se mueve parecido y recién después nosotros leemos.

**Por qué k=4.** Silhouette entre k=2 y k=5: 0,303 / 0,323 / **0,326** / 0,316. Con k=6 sube a 0,336 pero
aparecen grupos de uno o dos atributos que no se leen como etapa.

**Un error que corregimos.** Al agregar una tendencia nueva, el modelo se reentrenaba y la tendencia
nueva se volvía su propio grupo, cambiando los nombres de todos los demás. Ahora se entrena sobre las
filas base y las nuevas se asignan al centroide más cercano.

## 2026-09-23 · Los jeans por corte

**Problema.** Teníamos «denim», «mom jeans» y «ajustado» mezclados como si fueran la misma clase de cosa.

**Decisión.** Se agrupan por corte: **amplios** (baggy, wide leg, barrel, mom, slouchy), **medios**
(recto, bootcut, flare, tapered) y **ajustados** (skinny, slim, pitillo). Mom jeans no es un corte: es un
jean amplio, y se absorbe ahí.

**Lo que mostró el cambio.** Los ajustados eran el 73 % de la búsqueda de jeans en 2012; los amplios los
pasan en 2021; en 2025 es 55 / 22 / 23. Agregado como «denim» no se ve nada, porque las curvas se
cancelan. El K-means los separa: amplios y medios en pico, ajustados en saturada.

**Límite que apareció.** Vogue etiqueta «denim» y nada más: la pasarela no distingue cortes, así que
para los jeans el retraso entre capas no se puede medir corte por corte. Queda declarado en la ficha.

## 2026-09-23 · Contraste externo con Lyst

**Qué hicimos.** Cargamos 19 señales del informe anual de Lyst, con su porcentaje y su URL. No entraron
al modelo: se usan después, como un jurado que no vio nuestras cuentas.

**Resultado.** Coincide donde el modelo se la juega: +55 % en jeans anchos (2024), +56 % en cargo (2022),
+74 % en corset (2021) caen en los grupos que llamamos pico y ascenso.

**Lo que no usamos.** Las columnas de atributo de ese archivo son anotaciones de período repetidas en las
20 filas de cada marca, y los blancos significan «no relevado», no cero. Lo dice el propio README del
dataset. Sirve para contrastar una lectura; no para entrenar un clasificador.

**Dónde no coincide.** Lyst ve ballerinas (+75 %) y UGG Ultra Mini (+358 %) disparadas. Nosotros no
medimos calzado. Es el agujero más concreto que tenemos.

## 2026-10-05 · Entrega 2 · el prototipo

**Decisión de color.** El salmón que el grupo ya usaba como acento pasa a ser **el color de la IA**: lo
negro es medido, lo salmón es calculado o interpretado por un modelo. La misma regla rige adentro de la
app y adentro de la presentación.

**Baja contra alta fidelidad.** La consigna pedía baja fidelidad. Empezamos con wireframes esquemáticos
y los reemplazamos por pantallas con los gráficos dibujados a partir de los datos reales. El criterio:
un esquema decide qué información entra en cada pantalla; una pantalla real permite además discutir si
el dato se entiende.

**Mobile.** Se hizo una versión de teléfono que no es la de escritorio achicada: siete secciones en una
barra horizontal pasan a cinco pestañas abajo, las fichas van a una columna, y en Consulta los botones
son Cámara y Galería porque en un teléfono arrastrar un archivo no existe. El bump de Lyst bajó de seis
marcas a cuatro, porque a 306 píxeles de ancho seis líneas dejan de leerse.

## 2026-10-06 · Repositorio

Se arma el repositorio con la estructura de la cátedra. Los datasets originales no se suben: superan el
límite de GitHub o requieren cuenta. Van los links de descarga y la fecha en
`datasets/fuentes_y_descargas.md`.

## 2026-10-13 · Completar las fuentes hasta hoy

**Problema.** La pasarela termina en 2023 y Reddit en 2025. Varias capas no llegan a la fecha.

**Reddit: completado con dato real.** Bajamos los títulos de enero a octubre de 2026 de Arctic Shift. Para
empalmar con la serie probamos tres reglas de suavizado contra los valores del repo 2022–2025: la media
móvil centrada de 3 años los reproduce con 2,4 % de error mediano (hacia atrás: 17,5 %; sin suavizar:
37,2 %). Con esa regla, 2024 recalculado difiere 1,6 %. Corset, hoodie e Y2K marcan récord en 2026, con más
de 20 posts cada uno. Las caídas más grandes (cargo, crop top, chunky sneakers) son de términos con menos de
10 posts en el año: no alcanzan para leerse como tendencia, y lo dejamos dicho.

**Pasarela: proyectada, y lo decimos.** No existe dato público de looks etiquetados 2024–2026. Elegimos
el método por backtest entre 21 candidatos: ganó Holt amortiguado con 20,1 puntos de error sobre 100,
contra 20,9 de repetir el último año. Casi no mejora a no hacer nada. Queda como curva punteada con su
banda y **no entra al K-means**: clasificar con un número que el propio backtest no sostiene sería
contestar la pregunta con lo que no sabemos.

**Lo que no se completó.** H&M y Amazon no tienen ediciones más nuevas, y en el repo sólo hay sus métricas
resumidas: proyectarlos sería inventar. Google Trends 2026 sigue excluido por la deriva de abril. Lyst ya
llega a Q2-26.

Detalle y archivos: `datasets/completado_2026/`.

## 2026-10-13 · La consulta por imagen pasa a ser real

**Antes.** La pantalla de Consulta mostraba un resultado fijo (una campera de cuero dibujada).

**Ahora.** CLIP ViT-B/32 corre en el navegador: la foto no sale de la computadora. Hace dos cosas.
Clasifica la imagen contra los 18 atributos del K-means (zero-shot) y busca los looks más parecidos entre
14.000 looks reales de Vogue, usando los embeddings que ya trae el dataset.

**Por qué CLIP y no entrenar un clasificador.** No tenemos fotos etiquetadas por atributo propias, y las
etiquetas de Vogue sólo cubren 10 de los 18. CLIP no necesita entrenamiento y comparte espacio con los
embeddings del dataset: 25 de 25 fotos se encontraron a sí mismas en el primer puesto.

**Cuánto acierta.** Validado contra las etiquetas de Vogue en 150.000 looks: AUC mediano 0,90; el atributo
correcto queda entre los tres primeros entre el 67 % y el 92 % de las veces. Animal print es el punto débil
(20 %). Los seis atributos que Vogue no etiqueta quedan marcados «sin validar» en la interfaz.

**Ejemplos sin elegir a mano.** Los botones de ejemplo usan el primer look del índice con cada etiqueta, aunque
el resultado no sea el esperado (el de cuero da encaje primero).

Detalle: `prompts/prompt_consulta_por_imagen_v2.md`.

## 2026-10-13 · Links compartibles

**Problema.** La app no cambiaba la dirección al navegar: no había forma de mandarle a un cliente el link a
un atributo puntual, y el botón «Atrás» del navegador salía de la app.

**Decisión.** Cada pantalla tiene su dirección: `#recorridos/cargo`, `#detalle/floral`, `#consulta`. El
cliente va como `?c=fast` o `?c=nicho` (premium es el valor por defecto y no se escribe). Cambiar de pantalla
crea una entrada en el historial; cambiar de atributo o de cliente actualiza la dirección sin crearla, para que
«Atrás» vuelva a la pantalla anterior y no recorra cada clic. Botón «Copiar link» en la barra del cliente.

## 2026-10-13 · Entrada en dos pasos: vínculo y categoría

**Devolución del profesor.** Antes de elegir el tipo de cliente hay que separar si quien diseña trabaja en
relación de dependencia o por su cuenta, porque cambia cómo lee la misma tendencia.

**Decisión.** Paso 1: «Trabajo para una marca» / «Trabajo por mi cuenta». Paso 2: tres categorías (high
fashion, fast fashion, nicho), con la pregunta y el texto según la rama. Se reusan las claves del modelo
(`premium`, `fast`, `nicho`), así que `CONSEJO` y los gráficos no cambian.

**Por qué el vínculo no mueve la lectura de la etapa.** El lead time y en qué etapa conviene entrar los fija
la categoría: dependen de cuánto tarda en llegar la prenda a la tienda, no de quién firma el contrato. Lo que
cambia el vínculo es el riesgo: quien trabaja por su cuenta no compromete producción ni stock, así que donde
a una marca le conviene «Esperar», a esa persona le conviene «Explorar» —empezar a diseñar sin comprometer
la serie—. Las demás acciones no cambian. Está implementado como una capa sobre `CONSEJO`, sin duplicar la
tabla. También cambia el tratamiento: «tu marca» o «tu cliente».

**Lo que no se mostró.** El pedido original incluía, en cada tarjeta, ventana, fecha límite de decisión y
error medido por categoría. Esta versión de la app no tiene esa validación, así que las tarjetas muestran
sólo lo que sí está: el lead time y las acciones de `CONSEJO` por etapa.

**De paso.** «Premium» pasa a llamarse «High fashion» en la barra, para usar el término de industria. Se
corrigió un error previo: el detalle de cuero no abría porque buscaba «Campera de cuero» en el modelo, donde
se llama «Cuero».

## 2026-10-13 · Gráficos legibles y hasta 2030

**Devolución del profesor.** La interfaz y los gráficos se ven caóticos: no se puede seguir una línea, hay
demasiados puntos, y el gráfico termina en 2026 cuando lo que quiere ver quien diseña es hacia dónde va.

**Hasta 2030, sin prometer el futuro.** Cada curva sigue con «lo habitual»: el último valor medido más el
cambio mediano histórico de su capa a esa distancia, con el rango real. Probado: no le gana a repetir el último
valor (pasarela 20,9 contra 20,9; búsqueda 11,4 contra 12,6). Por eso la leyenda dice «no es un pronóstico» y
las líneas quedan casi paralelas: a todas se les aplica el mismo movimiento mediano, y abrirlas sería dibujar
una divergencia que los datos no muestran. Reemplaza en la app a la proyección de Holt de pasarela, para que
las cuatro capas usen el mismo criterio.

**Cómo se separan las líneas sin inventar.** Etiqueta directa al final de cada línea (nombre y valor en 2030,
separadas al menos 14 px); un guión por capa, el mismo en el tramo medido y en el habitual; halo del color del
fondo en los cruces; clic o teclado en la leyenda para aislar una capa (las demás quedan al 15 %) y ver su
rango; medido 2,4 px, habitual 2 px, bandas al 5 % y 9 % sólo en la capa aislada. Se sacaron los puntos de pico
(están en el panel de al lado) y el tramo punteado de pasarela anterior a 2010. En teléfono, un gráfico chico
por capa.

**Código visual común.** Llena = medido · punteada = lo habitual · punto hueco = año incompleto · tenue = poco
dato o estimado. La curva de cascada del detalle, que es estimada, dejó de ser punteada y pasó a tenue.

**Tu prenda en tienda.** Una línea vertical en hoy + el lead time de la categoría. Se mueve poco (de noviembre
de 2026 a abril de 2027) porque los lead times son de semanas o meses; el pedido original hablaba de ventanas
de 2026, 2028 y 2030 por categoría, pero esa validación no existe en esta versión y no se inventó.

## 2026-10-13 · Verificación de licencias

**Qué hicimos.** Fuimos a la ficha de cada una de las cuatro fuentes que teníamos marcadas
«a verificar» desde septiembre.

**Qué encontramos.** Tres de las cuatro **no declaran licencia alguna**:

| Fuente | Resultado |
|---|---|
| Vogue Runway (`traopia/vogue-runway`) | Sin licencia. La ficha dice «scraped from Vogue on 2023-03-31», importado del Internet Archive, con las imágenes apuntando a servidores de Condé Nast |
| Amazon Reviews | Sin licencia; única condición, citar a Hou et al. (2024), arXiv:2403.03952 |
| Wish 2020 (Kaggle, jmmvutu) | Sin licencia, sin autor nombrado y sin procedencia declarada |
| Zara febrero 2024 (Kaggle) | No verificable: falta la URL exacta del dataset |

**La lectura.** «Sin licencia declarada» no es lo mismo que libre: es lo contrario. Nadie otorgó
permiso explícito, y en el caso de Vogue el contenido de origen es editorial de Condé Nast.

**Decisión.** Se declara tal cual en el readme y en `fuentes_y_descargas.md`, en vez de inventar una
licencia o dejar «a verificar» indefinidamente. En la práctica: uso académico, sin redistribuir
ningún dataset, citando cada fuente. Es la misma política que ya veníamos aplicando —los pesados no
se suben al repositorio— pero ahora está fundamentada.

**Pendiente concreto.** Quien bajó el dataset de Zara de febrero 2024 tiene que pegar la URL de
Kaggle en `fuentes_y_descargas.md` y repetir la verificación. Es la última que falta.

## 2026-10-13 · El Zara de febrero 2024 es el cuarto dataset sintético

**Qué probamos.** Al llegar el archivo lo testeamos como a los tres anteriores.

**Qué encontramos.** La columna `Sales Volume` no son ventas:

- correlación con el precio: **−0,07**
- media con promoción 1.827, sin promoción **1.821** — seis unidades de diferencia sobre 1.824
- desvío observado 696 contra 710, que es el de una uniforme sobre el mismo rango
- los diez deciles con la misma cantidad de productos

Las ventas reales de retail son muy asimétricas: unos pocos productos se llevan casi todo. Esto es
plano. `Promotion`, `Seasonal` y `Product Position` se reparten casi 50/50 o en tercios, como se
esperaría de columnas generadas al azar.

**Lo que sí es real** es lo scrapeado: `name`, `description`, `price`, `url`, `sku`, `terms`,
`section` y la fecha. Las descripciones son copy auténtico de Zara, y es exactamente la parte que
usamos para contar proporciones. O sea que el uso que le veníamos dando está bien; lo que hay que
no hacer es tocar las columnas de venta.

**Dos cosas que no sabíamos del archivo.** Es **86 % menswear** (218 contra 34), el desbalance
opuesto al que suponíamos para el resto del corpus. Y trae **31 productos de calzado**, todos de
hombre: es lo único de calzado que tenemos, y el calzado era el agujero declarado frente a Lyst.

## 2026-10-13 · Tres intentos de salvar la predicción, y un casi-hallazgo que no era

Después de que los cuatro métodos fallaran, probamos tres caminos distintos.

### 1 · Un modelo global en vez de uno por serie

**Qué es.** En vez de ajustar una curva por atributo, se entrena **una sola regla** sobre las 16
series juntas: dado el recorrido de los últimos 5 años, cuánto se mueve en los próximos h. Validado
dejando afuera la serie que se evalúa. Es la técnica por la que un panel más grande serviría.

**Resultado.** Tampoco le gana a repetir el último valor: −2,0 % a un año, +0,4 % a dos, −2,6 % a
tres, −5,8 % a cinco.

**Qué significa.** El problema no es que tengamos pocas series. Sumar los 19 términos que faltan no
iba a salvarlo, así que no vale la pena ir a buscarlos para esto.

### 2 · Predecir algo que no sea búsqueda

**Qué probamos.** Contra las dos únicas señales comerciales que tenemos por atributo: el cambio en
reseñas de Amazon 2019-2022 y el de Google Shopping 2022-2025.

| Predictor | Amazon (n=11) | Shopping (n=12) |
|---|---|---|
| Nivel de búsqueda | +0,13 | **+0,61** |
| Momento de búsqueda | −0,09 | +0,41 |
| Nivel de pasarela | −0,56 | **+0,67** |
| Momento de pasarela | −0,55 | +0,30 |

Con esos tamaños de muestra hace falta |r| > 0,6 para decir algo. Contra Amazon **no hay nada**.
Contra Shopping el nivel de búsqueda y el de pasarela pasan raspando.

**El límite honesto:** Google Shopping sigue siendo búsqueda, no venta. Que la búsqueda prediga la
búsqueda comercial no sorprende a nadie. Nos falta una serie de ventas de verdad.

### 3 · ¿La pasarela adelanta? El casi-hallazgo

**Qué hicimos.** Rehacer el test de la H5 **atributo por atributo** en vez de promediado, porque el
promedio puede tapar que adelante en unos y no en otros.

**Lo que apareció.** En niveles, espectacular: **7 de 13 atributos** con su correlación máxima en
rezago 3 o 4 años — jeans amplios +0,97, jeans medios +0,95, trench +0,93, buzo +0,89, cargo +0,82.
Parecía que la H5 se salvaba con un adelanto de cuatro años.

**Por qué no lo es.** Dos series que suben correlacionan alto aunque no tengan nada que ver. Al
repetir el test sobre los **cambios año a año** en vez de los niveles, se desarma: de 13 atributos
sólo **cargo** (k=2, r=+0,75) y **capa** (k=4, r=+0,74) superan el umbral. Y con 13 atributos por 5
rezagos son **65 pruebas**: por puro azar se esperan unas 3 que pasen. Dos no es más de lo que da
tirar una moneda.

**Decisión.** La H5 sigue rechazada a escala anual. Dejamos documentado el casi-hallazgo porque es
exactamente la clase de resultado que uno quiere creer, y el detrend es lo que lo descarta.

### Lo que sí falta, y es concreto

**VISUELLE** (github.com/HumaticsLAB/GTM-Transformer) tiene 5.577 productos de Nunalie 2016-2019 con
**ventas semanales y Google Trends ya alineados**. Es exactamente la serie de ventas que nos falta, y
ya lo teníamos identificado desde septiembre sin usarlo. Se baja llenando un formulario:
https://forms.gle/cVGQAmxhHf7eRJ937 — lo tiene que completar alguien del grupo. El repositorio es
MIT, pero la licencia del dataset no figura: hay que leerla en el formulario o en el paper
(arXiv:2109.09824).

## 2026-10-13 · La prueba contra ventas reales: VISUELLE

Conseguimos el dataset que nos faltaba y pudimos correr, por primera vez, la pregunta que el
proyecto siempre quiso contestar: **¿la búsqueda predice la venta?** Hasta ahora predecíamos
búsqueda con búsqueda, que es un proxy.

**Los datos.** VISUELLE: 5.577 productos de Nunalie con sus **ventas semanales reales** (12 semanas
desde la salida de cada uno) y 219 semanas de Google Trends para 96 términos —categorías, colores y
tejidos—, ya alineadas. Temporadas SS17 a AW19.

**El diseño.** Los predictores salen de la búsqueda del atributo **en las 12 semanas anteriores** a
la salida del producto, nunca de las posteriores. Se entrena con SS17–AW18 y se prueba con SS19 y
AW19. La base a vencer es «predecí el promedio de la categoría», que es lo que haría cualquiera sin
modelo.

### A nivel producto: no predice nada

| Predictor | r | n |
|---|---|---|
| Nivel de búsqueda de la categoría | **+0,036** | 5.577 |
| Pendiente de búsqueda de la categoría | +0,009 | 5.577 |
| Nivel de búsqueda del color | −0,121 | 5.577 |

Con 5.577 productos el umbral de significancia es 0,026, así que +0,036 «da significativo». Y no
sirve para nada: explica el **0,1 % de la variación** de las ventas. Es el ejemplo de manual de la
diferencia entre significativo y útil.

Fuera de muestra el modelo con búsqueda es **6,5 % peor** que predecir el promedio de la categoría
(EAM 0,3034 contra 0,2848).

### A nivel categoría × temporada: algo, pero poco

Agregando los 5.577 productos en 134 grupos de categoría × temporada —que es el test justo, porque
la venta de **un** producto depende del diseño, el precio y la góndola, no del atributo:

| Objetivo | Nivel de búsqueda | Pendiente |
|---|---|---|
| Venta total del grupo | **+0,184** | −0,076 |
| Venta media por producto | **+0,196** | −0,031 |

Con n=134 el umbral es 0,170, así que el nivel pasa raspando: explica cerca del **4 %**. Positivo y
en la dirección esperada, pero chico.

### Lo que esto significa para CICLO

**El momento no sirve.** El modelo del proyecto usa nivel y momento. El nivel tiene una señal débil;
el **momento no tiene ninguna** —a nivel producto +0,009, a nivel categoría −0,076, las dos veces
indistinguible de cero. Y el momento es justamente lo que sostiene la lectura de «en qué etapa está».

**Qué es CICLO entonces.** Un instrumento **descriptivo**: dice dónde está un atributo en su ciclo
cruzando capas, y eso está contrastado contra Lyst, que es un jurado externo que el modelo no vio.
No es un predictor de ventas, y ahora lo sabemos medido en vez de suponerlo. Es el mismo tipo de
corrección que hicimos en septiembre con los datasets sintéticos.

**Una lectura más incómoda.** La búsqueda tampoco predice bien cuántos productos lanza Nunalie de
cada categoría (r=+0,146, por debajo del umbral). Si la marca mirara las mismas señales que nosotros
y le funcionaran, esa correlación sería alta.

### Sobre el dataset

- Fuente: https://github.com/HumaticsLAB/GTM-Transformer · paper arXiv:2109.09824
- Descargado: 13/10/2026, por formulario
- **No se sube al repositorio**: son 2,3 GB, casi todo imágenes, y no es nuestro para redistribuir.
  El repositorio del código es MIT, pero eso cubre el código, no los datos: la licencia del dataset
  no figura. Queda como las otras tres: sin licencia declarada, uso académico, citando la fuente.
- Lo que usamos son tres CSV que suman 2 MB: `gtrends.csv`, `train.csv` y `test.csv`.

## 2026-10-13 · Unificar con la otra copia: 2025 fuera, el cono y la ventana

**Qué pasó.** Había dos copias del repositorio trabajando en paralelo desde el 6/10. Se compararon y se trajo de
la otra lo que estaba mejor resuelto, sobre la base de esta (que tiene CLIP, links, Reddit 2026 y la entrada
en dos pasos).

**2025 queda fuera de la búsqueda.** Lo encontró la otra copia y lo verificamos con nuestros datos: el cambio
medio anual de las 16 series es +3,2; en 2025 es +18,9, suben 15 de 16 y 12 tocan su máximo ese año. Es el salto
de medición de Google, empezado antes de 2026. La búsqueda se mide hasta 2024 y 2025 se dibuja tenue. Cambia
el panel «Cuándo tocó techo» y el gráfico de retrasos: lunares (pico 2019), animal print (2012), capa (2015) y
corset (2022) dejan de figurar como «sigue subiendo». Corrige también un error de esta copia: «lo habitual»
arrancaba de 2025, y por eso jeans amplios terminaba en 113; ahora termina en 70.

**El cono reemplaza a «lo habitual».** Mismo criterio —no es un pronóstico—, pero medido bien: búsqueda
detrendeada (cada año dividido por la mediana de los 16 atributos), sin 2025, 224 tramos. Lo calculó la otra
copia con un módulo que no se subió; `codigo/calcular_cono.py` lo reproduce cifra por cifra. Cada capa sigue
desde su último dato bueno con la mediana; la banda (percentiles 20–80 y 5–95) va sólo alrededor de la
búsqueda mundial, que es donde se midió el error.

**La ventana por categoría.** Cuánto tiempo la prenda tiene que seguir leyéndose actual: fast fashion 1 año,
contemporary 2, high fashion 3, diseño emergente 5. No es el lead time: una marca de nicho produce en tres meses
pero su apuesta tiene que aguantar cinco años. La ventana es un supuesto de diseño; el error a esa distancia
(±12, ±16, ±19, ±25) sí está medido. En el gráfico, «tu ventana» se mueve a 2026, 2027, 2028 o 2030 y la línea
sigue apagada más allá. Las tarjetas de la entrada muestran lead time, ventana, decide hasta y error.

**Contemporary vuelve al selector**, con su fila de `CONSEJO`, pero no a la entrada en dos pasos, que sigue con
tres categorías. Se adoptan los textos de la otra copia: lead time, high street, revival.

**Pendiente.** El K-means usa el momento de búsqueda 2024–25, contaminado por el salto. Recalcularlo con
2023–24 puede mover atributos de etapa; se hace aparte. También quedan textos de lectura escritos a mano que
citan 2025 como año de retorno (lunares, animal print).

## 2026-10-13 · La app como asistente de diseño: preguntas, Diseñar y la búsqueda corregida

**Devolución del profesor.** La interfaz es confusa: un mar de datos y gráficos. Pidió referencias visuales de
cada tendencia.

**La idea del grupo.** Que la app acompañe a quien diseña en vez de mostrarle todo: primero sabe quién es,
después lo lleva paso a paso —prenda, corte, color, estampa— y en cada paso le recomienda según lo que se
mueve afuera, pero la que decide es la persona.

**Las preguntas del principio.** País, público (mujer, hombre, sin género), si trabaja para una marca o por su
cuenta, y categoría. Con eso se filtra qué mostrar. El país importa por cómo funciona la moda: se crea afuera y
llega después. Para Argentina la app agrega «¿ya llegó acá?», comparando la búsqueda argentina con la mundial:
el jean skinny tocó techo afuera en 2012 y acá en 2016, el corset un año después, el cargo el mismo año. El
desfase va de 0 a 4 años, no es una regla. De otros países no hay datos locales y la app lo dice.

**Diseñar.** Es la pantalla principal después de las preguntas. Cada paso tiene tarjetas con una foto real de
pasarela (filtrada por público), la acción para el perfil y si gana o pierde terreno afuera; lo recomendado
queda marcado. Los cortes de jean se llaman como se llaman —baggy, wide leg, mom, barrel, recto, bootcut, flare,
tapered, skinny, slim— y para cada uno se usa su parte de todas las búsquedas de jeans. El color sale de leer con
CLIP la pasarela 2018–2023 (`prompts/prompt_disenar_referencias_y_colores_v1.md`): es interpretación de un
modelo, no venta, y así está marcado. Los gráficos siguen en «Recorridos» para quien quiera ver el detalle.

**La búsqueda, corregida en vez de recortada.** 2025 había quedado fuera por el salto de medición de Google. En
vez de perder el año, cada búsqueda se lee como peso frente a las otras búsquedas de moda (cada año dividido por
la mediana de los 16): 2025 vuelve a ser un año normal y queda lo que le importa a quien diseña, qué gana terreno
y qué lo pierde. Se usa desde 2010, porque antes había tan pocas búsquedas de moda que cualquier término pesaba
de más. El K-means ya usaba esta corrección (media de 35 términos): se verificó y no hizo falta recalcularlo.
Argentina no tuvo el salto y se usa tal cual. El cono se volvió a medir con 2025 adentro.

**Lo que se sacó de la vista.** La fila de cifras de Recorridos («1,28 M looks», «retraso 0 a +2», que además
contradecía que la pasarela no adelanta a la búsqueda) y la tira de estado de las fuentes del Radar. En su lugar:
la decisión para el perfil y qué gana y qué pierde terreno afuera.

**Siluetas en vez de sólo fotos (13/10/2026).** Una foto de pasarela trae lavado, modelo y fondo, y el corte se
pierde. En «Diseñar» los cortes de jean se muestran con un dibujo plano propio (`app/siluetas/`, todos con la
misma cintura: sólo cambia la pierna) y las estampas con una muestra de tela en el color que elegiste; la foto de
pasarela queda chica en una esquina, como referencia. En «Tu diseño» el jean se dibuja relleno con tu color y tu
estampa. Mom no es un corte (es tiro alto + pierna tapered) y se muestra así; el pied-de-poule quedó mal dibujado y
no se usa. Abrigos, buzo, cargo, corset y las estampas sin muestra (floral, encaje, gamuza) siguen con foto.
Fits, cuellos y mangas quedan guardados para cuando la app los pregunte como ejes aparte.

**Todo dibujo, sin mezcla con fotos (14/10/2026).** Tarjetas con foto y tarjetas con dibujo juntas eran «una
ensalada de frutas». Ahora cada opción de «Diseñar» es un dibujo plano: las siluetas de la carpeta del grupo más
las que faltaban (abrigos, cargo, corset, capucha, floral, encaje, gamuza, y lunares y rayas rehechas porque las
originales no repetían sin costura), dibujadas en el mismo estilo con `codigo/dibujar_siluetas.py`. Las fotos de
pasarela quedan plegadas al final de «Tu diseño», como referencia. Cada tarjeta dice una sola cosa: la acción y
un dato.

**Remeras y buzos: fit y cuello.** Remeras es prenda nueva; buzos pasó de «hoodie» a seis fits (al cuerpo,
regular, relaxed, oversized, boxy, cropped) y cinco cuellos con capucha. No hay búsqueda por fit ni por cuello:
qué gana presencia lo lee CLIP sobre la pasarela de la prenda (2018–19 contra 2022–23), como el color, y está
marcado como interpretación. El cuello es la lectura más débil: en una foto de pasarela entera se ve chico.

**La pregunta del país, afuera.** Con dos opciones (Argentina / otro país) quedaba raro, y una lista de países
prometería datos locales que no tenemos. La entrada es de tres preguntas. El dato argentino queda en
Recorridos, como «búsqueda local (AR)», para cualquiera.

**Mangas, más cuellos y los dibujos adentro de la página (14/10/2026).** Remeras y buzos suman el paso «Manga»
(corta y larga primero; después sin manga, tres cuartos, hombro caído, raglan, abullonada y globo), leído por CLIP
igual que fit y cuello. Remeras suma halter, cuello drapeado y mock neck. Halter, drapeado, abullonada y globo no
se muestran si diseñás para hombre. Los dibujos ahora viajan dentro de los datos (`DIS.svg`, lo arma
`codigo/armar_diseno.py`) y no como archivos aparte: así no hay tarjetas vacías mientras cargan ni diferencias
entre navegadores.

**Menú más corto.** Cuatro secciones a la vista —Diseñar, Tendencias (el radar), Recorridos y Buscar por imagen—
y el resto (El ciclo, Marcas, Retornos, Método) detrás de «Más».

## 2026-10-20 · Netlify como app oficial y Groq en vivo

**Problema.** IA-5 corría con un prompt fijo desde la Entrega 2. Llamar a Groq desde el navegador
expone la clave, y GitHub Pages sólo sirve archivos: no puede guardar un secreto.

**Decisión.** La app oficial pasa a Netlify (`ciclo-udesa.netlify.app`), con una función
(`netlify/functions/lectura.mjs`) que guarda la clave como `GROQ_API_KEY` y arma el prompt del lado del
servidor. GitHub Pages queda como espejo: ahí el botón avisa que la lectura en vivo sólo corre en la app
oficial.

**Cómo se usa.** En Recorridos, debajo de la recomendación fija, «Pedir lectura en vivo». El navegador
manda sólo métricas del atributo (nivel y momento en pasarela y búsqueda, picos, validación) y el tipo de
cliente; la función valida cada campo contra una lista cerrada, así que no entra texto libre al modelo.
La respuesta sale en salmón, marcada como interpretación, con el modelo y la versión del prompt.

**Lo que corregimos al armarlo.** La tabla del K-means guarda el pico de búsqueda de Jeans baggy en 2025,
el año del salto de medición. Mandarlo así contradecía un límite declarado; ahora la función recibe el
pico hasta 2024, el mismo que dibuja la app. El momento de búsqueda todavía usa 2024–25: sigue pendiente.

**Por qué un botón y no automático.** Cada lectura es una llamada que cuesta y tarda. La recomendación
fija sigue a la vista: las dos se pueden comparar.

## 2026-10-20 · El K-means sin 2025, y sin calzado

**Problema.** Desde el 13/10 estaba pendiente: el K-means medía la búsqueda con 2024–25, y 2025 es el año
del salto de medición de Google. Cuatro de las variables del modelo dependían de ese año: el nivel
(promedio 2024–25 sobre el máximo) y el momento (2024–25 contra 2021–22).

**Cómo lo recalculamos.** Encontramos el script original (`kmeans_ciclo.py`) y las 35 series mundiales
con las que se detrendea. Con la definición vieja se reproducen los 18 valores de la app con error menor a
0,001, así que la base es la misma. La nueva corre la ventana un año: nivel 2023–24 sobre el máximo hasta
2024, momento 2023–24 contra 2020–21. Pasarela y validación no cambian. Queda en
`codigo/recalcular_kmeans_sin_2025.py`.

**Calzado afuera.** La app trabaja con ropa: no va a haber calzado. «Zapatilla chunky» sale del K-means y
de la consulta por imagen (IA-6, `prompt_consulta_por_imagen_v3.md`). El modelo pasa a 17 atributos. Deja
de ser un pendiente y pasa a ser un límite declarado por decisión.

**Qué cambió.** Seis atributos cambian de etapa. Lunares, cuero, encaje, cuadros y piel pasan de «en
retorno» a «saturada»: su retorno era el salto de 2025. Capa pasa de «pico» a «saturada». «En retorno»
queda con un solo atributo, animal print. Pico (7), saturada (8) e Y2K en ascenso se mantienen. Los
movimientos más grandes del momento son cargo (−0,09 → +0,64) e Y2K (−0,07 → +0,81): con la base 2021–22
ya estaban arriba y la suba no se veía.

**k=4, con la silhouette en contra.** Sin 2025 la silhouette es 0,387 con k=2, 0,384 con k=3 y 0,373 con
k=4. Antes k=4 era el mejor; ahora los datos no lo piden, aunque la diferencia es chica. Nos quedamos con 4
porque con menos grupos no se separan etapas, y lo decimos en la pantalla del modelo: dos grupos tienen un
solo atributo (Y2K y animal print).

**Lo que no se tocó.** Los textos de Recorridos usan la búsqueda corregida por la mediana (13/10), donde
2025 sí cuenta: lunares sube de 37 a 64 en 2025 y su texto de «retorno cada seis años» se sostiene ahí,
aunque el K-means ahora lo ponga en «saturada». Son dos lecturas distintas: el K-means mira 2023–24 contra
2020–21. El de animal print decía «otra vez 2025» y la serie sube en 2024: se corrigió. La nota de
`prompt_lectura_recomendacion_v2.md` que dice que el momento usa 2024–25 ya no vale; no se edita porque los
prompts no se pisan.

**La clave, conectada (20/10/2026).** Con `GROQ_API_KEY` cargada en Netlify, Groq devolvió 404: ya no
ofrece Llama. La función pasa a `openai/gpt-oss-120b` (`prompt_lectura_recomendacion_v3.md`). La primera
lectura real ya muestra que el modelo y la recomendación fija pueden no coincidir (jeans baggy en high
fashion: «Entrar» contra «Esperar»), y eso es justamente lo que la interfaz deja comparar.

## 2026-10-20 · Preguntale a CICLO: el LLM de la clase, hecho para CICLO

**Qué pidió la cátedra.** Un LLM para la app como los de la clase. Por ahora, la versión que corre con la API
key de cada uno y en el navegador (V1/V2), no la de servidor (V3/V4).

**Cómo funciona.** Una vista nueva, «Preguntar». Se pega la API key de Groq (queda en el navegador) y se
pregunta en lenguaje natural. El modelo recibe el perfil elegido en la app y DATOS: un Markdown con el
formato de los ejemplos de la clase. Contesta un JSON que la página valida y muestra en salmón.

**La fuente de datos es nuestra y se genera.** `app/llm/ciclo_datos.md` lo arma `codigo/armar_datos_llm.js`
desde las constantes de la app: cómo leer cada número y de qué capa sale, etapas, perfiles, la regla fija
por etapa y perfil, un resumen de los 20 atributos, una ficha por atributo (pasarela, búsqueda hasta 2024,
peso afuera, Argentina, validación, lectura, sinónimos), lo de Diseñar (cortes, fits, cuellos, mangas,
colores leídos por CLIP) y lo que CICLO no puede responder. Escribirlo a mano lo habría desactualizado con
el primer cambio del modelo.

**Lo que no copiamos de los ejemplos.** El documento entero pesa ~7.700 tokens y el plan gratis da 8.000 por
minuto. Se manda lo general siempre y sólo las fichas que nombra la conversación: ~2.900 tokens por pregunta.

**Lo que corregimos al probarlo.** Contestó «Entrar» para high fashion en pico aunque la regla estaba en
DATOS: ahora la página calcula la regla y la pega en la ficha, y avisa si el modelo se aparta. Confundió dos
cuellos porque la línea decía «Halter 17 % (+7,8)»: ahora dice «Halter: 17 %, +7,8 puntos». Detalle y
pruebas en `prompts/prompt_asistente_v1.md`.

**IA-5 sigue igual.** La lectura de Recorridos usa la clave guardada en Netlify; «Preguntar» no depende de
ella.

## 2026-10-20 · El arranque, el color de la acción y la estética de revista

**El arranque.** La app podía abrir en la portada vieja. Dos causas. La portada y el radar no tenían
`hidden` en el HTML: si el script fallaba antes de arrancar, quedaban a la vista. Y con un perfil guardado, al
restaurar el selector de cliente se escribía `#portada?…` en la dirección (la vista inicial todavía era la
portada), y después el arranque leía esa misma dirección y volvía a la portada. Ahora todas las vistas
empiezan ocultas y sólo el arranque decide cuál se ve; restaurar el perfil no toca la dirección; el arranque
está protegido y, si falla —adentro o antes de llegar—, se muestra el gate con un aviso, nunca una pantalla
equivocada sin explicación. Las tres preguntas siguen siendo la entrada; si el perfil ya estaba guardado no
se saltea en silencio: arriba de cada vista dice «Diseñando para mujer · marca de fast fashion · cambiar».

**El color de la acción.** «Entrar» salía en rojo (era el salmón de la IA), justo al revés de lo que dice.
Pasa a semáforo: Entrar verde, Esperar y Explorar ámbar, Salir rojo, siempre con la palabra, para que se lea
en blanco y negro y por quien no distingue rojo de verde.

**La tesis de color, actualizada.** Decía «interfaz monocroma para que el único color de la pantalla sea el
de las prendas», y el semáforo la contradice. Queda así: **negro es medido, salmón es calculado o
interpretado por un modelo, y los tres colores de acción están reservados para la recomendación**, que es
una decisión y no un dato. Nada más lleva color. Para cumplirlo se sacaron colores que se habían colado: el
azul de las etiquetas «medido» y de los focos, el verde y rojo de «gana/pierde terreno» (ahora negro, el
signo lo dice), y los colores de las series en los gráficos, que pasan a grises (cada capa ya tenía su tipo
de línea). Cinco etiquetas «interpretación» que salían en rojo pasan a salmón. Está escrito igual en la
pantalla de Método.

**La estética.** La portada tenía la vibra de revista y el resto no. Ahora todas las vistas: Bodoni Moda de
80 a 116 px en los títulos contra IBM Plex Mono de 10–11 px en mayúsculas para las etiquetas, sin tamaños
intermedios; márgenes anchos; grilla asimétrica (la etiqueta de sección a la izquierda, título y bajada en
la columna ancha); texto en columnas de 60–70 caracteres; reglas de 1 px; sin esquinas redondeadas, sombras
ni botones con relleno (de línea fina o texto subrayado); numeración de sección como sumario, en el orden del
menú (01 · Diseñar … 09 · Método, igual en el índice de la portada); paleta negro, crema #F6F0EB y blanco. Se
hizo como un bloque al final del CSS que pisa lo anterior, para no reescribir 480 líneas.

**Los gráficos vuelven a tener color (20/10/2026).** Pasar las series a grises hacía que el K-means y
Recorridos se leyeran peor: cuatro grupos en cuatro grises no se distinguen. Vuelven sus colores de serie, que
sirven sólo para separar líneas y grupos. Gana/pierde terreno sigue en negro: está en dos columnas con su
signo, y en verde y rojo se confundía con Entrar y Salir. Los subtítulos de sección (Bodoni) suben a 36–60 px
y llevan una regla de 1 px arriba: abren sección en vez de ser un tamaño intermedio.

## 2026-10-20 · Siete frentes: entrada, señal, taxonomía, materiales, combinaciones, dos capas y la barra

**La entrada, siempre.** La app abre en las tres preguntas aunque haya respuestas guardadas: vienen marcadas y
alcanza con «Continuar». Sólo un link que trae el perfil (`c`, `v`, `pu`) la saltea. Se borra `perfilListo`
y sale la barra de perfil del header: cambiar de cliente a mitad de camino recalculaba todo y hacía sentir la
app inestable. «Cambiar perfil» queda al final del menú. La categoría suma contemporary.

**La tesis de color, otra vez y con arquitectura.** Una tarjeta podía decir «recomendado» con borde rojo, y
«gana presencia» salía en rojo: el borde, el texto y el ícono decidían su color cada uno por su lado. Ahora una
sola función, `señal(atributo, perfil)`, devuelve estado, palabra, porqué, clase e ícono, con cuatro estados:
entrar (verde), esperar (ámbar), salir (rojo) y **sin-dato (neutro, no rojo)**. En el CSS el color sale sólo de
la clase `s-<estado>`. La regla queda: **negro = medido, salmón = interpretado por un modelo, los tres de
semáforo reservados para la señal**, siempre con la palabra y un ícono.

**Taxonomía.** El jean no es una prenda: es pantalón + denim. Prenda › tipo › corte › tiro, y material,
detalle y estampa como ejes aparte (`codigo/taxonomia.py`). Mom, boyfriend y jeggings dejan de ser cortes y
quedan como alias de búsqueda: sus series suman a straight, tapered y skinny. En Recorridos y el K-means los
grupos agregados siguen como se midieron en septiembre (las dos búsquedas viejas dentro de «amplios");
recalcularlos es un pendiente declarado.

**Materiales y detalles.** 35 materiales en ocho grupos; el encaje pasa a detalles. Sólo se ofrece lo que se
produce en cada prenda. 16 texturas dibujadas (no fotografiadas: las fotos no tienen licencia).

**Recomendaciones que no pueden ser falsas.** Las combinaciones imposibles no se ofrecen (lunares en denim,
camuflado en satén, toile en punto). La ficha recomienda sólo si el corte o tipo, la estampa y el detalle
tienen serie, con al menos una serie medida —CLIP solo no alcanza, es interpretación—, y escribe de dónde sale
cada número. Si no puede escribir esa línea, dice «Sin recomendación».

**Dos capas a la vista.** Todo el vocabulario (117 atributos) aparece con dibujo y definición; cada panel
cuenta «x de n con dato medido». Lo que no tiene serie se ve neutro, no rechazado.

**La barra.** Lo elegido se acumula en chips en una barra fija abajo; cada chip vuelve a su paso sin perder el
resto, y «Armar la ficha» junta todas las señales.

**Un bug viejo.** Las muestras de estampa nunca se habían visto: `url("…")` dentro de un `style` con comillas
dobles cortaba el atributo.

## 2026-10-20 · Los jeans reagrupados y el K-means otra vez

**Qué cambió.** Mom y boyfriend dejan de contar como «amplios» y pasan a «medios», como dice la taxonomía.
`codigo/regrupar_jeans.py` reconstruye la serie mundial de cada grupo: el volumen total de jeans sale de
serie ÷ participación en cada grupo, y el grupo nuevo es participación × total. Control: los ajustados, que
no cambian de términos, se reproducen con un error máximo de 0,3 sobre 100. Se regeneran JE, REC, GREL y el
CSV, y el K-means con `codigo/recalcular_kmeans_sin_2025.py`.

**Qué movió.** Mom tuvo su pico en 2020–21 y después cayó: sin él, los amplios suben +161 % en el momento
de búsqueda y los medios bajan −34 %. Jeans amplios y cargo quedan juntos en «pico»; los medios pasan a
«saturada»; lunares, cuero, encaje, cuadros, piel y animal print forman «en retorno». Silhouette con k=4:
0,320 (no es la mejor; se queda en 4 por lo mismo de siempre).

**Un error de nombre que salió con esto.** El nombrador era goloso: el par grupo–etapa más cercano primero.
Al último grupo le quedaba la etapa sobrante, y Y2K —subiendo +81 %— salía «saturada». Ahora los cuatro
centros toman juntos la combinación de etapas con menor distancia total. Y2K vuelve a «en ascenso».

## 2026-10-20 · Cajas, procedencia sin color, dato prestado, «El ciclo»

**El rojo, por última vez.** Había dos reglas peleando por el canal color: el salmón y su terracota (`--ia`,
`--ia-t`) marcaban «interpretado por un modelo», y las recomendaciones son interpretadas, así que salían
rojizas. La procedencia sale del canal color: se marca con texto, ícono y línea punteada (● medido,
◇ interpretado, ↪ prestado). El color queda sólo para la señal, con cuatro estados. **Se retira la regla del
salmón** que venía de la Entrega 2.

**Cajas cerradas.** Toda opción elegible es una caja de cuatro lados, de al menos 44 px, con hover, foco
visible y un estado elegido que se distingue sin color (borde doble).

**Dato por cercanía.** Las hojas sin serie propia toman la de un pariente y lo dicen en la tarjeta: hermano de
la misma familia, después el padre, después el atributo suelto (el color en toda la pasarela). Nunca se salta
a otra familia sin parentesco. El pantalón largo pasa a tener dato propio: las tres series de jean. Las 34
búsquedas nuevas que llevarían a ~50 hojas con dato propio no se exportaron: el plan
(`plan_exportacion_trends.csv`) no está en el repositorio y Google Trends se baja a mano.

**«El ciclo».** Recorridos no se entendía. Ahora contesta una pregunta: cuándo picó y cuánto tardó en volver.
Cada atributo dice su último pico, si sube o baja, los años desde el pico y, si hay dos picos, la distancia
entre ellos, en una frase. El K-means pasa a llamarse «El modelo». El gráfico arranca en el primer año con dos
capas y marca dónde entra cada fuente.

**Dos bugs viejos que salieron al dibujar.** Las barras de color de Tendencias nunca se habían visto (dentro
de un `<button>` flex un bloque vacío queda de ancho cero), y las muestras de estampa tampoco (un `url("…")`
dentro de un `style` con comillas dobles).

**Dos decisiones (20/10/2026).**
- **k = 4, y se queda.** La silhouette prefiere k=2 (0,361) y después k=6 y k=5, pero con dos grupos el modelo
  sólo diría «sube o baja», que ya lo dice la señal; y con 5 o 6 aparecen grupos de un atributo. El K-means está
  para nombrar etapas, y cuatro es lo mínimo que las separa. Queda declarado en la pantalla del modelo.
- **La bermuda toma el dato del pantalón largo, no del cargo.** El cargo no es su pariente en el árbol (está en
  detalles), y el préstamo salta de familia, que es justo lo que la regla prohíbe. Hermano primero, como short y capri.

**Cuántas hojas tienen dato.** Sobre 128 hojas (tipos, cortes, tiros, materiales, detalles, estampas y los 12
colores del vocabulario): **26 directo, 39 prestado, 63 sin dato**. El plan para salir a buscar lo que falta está
en `datasets/plan_exportacion_trends.csv` (36 términos en 9 lotes con trench coat de ancla) y se pega con
`codigo/pegar_lotes_trends.py`.

**Las 36 búsquedas nuevas, pegadas (20/10/2026).** Entraron 32 de 36 (el ancla pega en los nueve lotes). Las hojas
con dato directo pasan de 26 a 58; quedan 36 prestadas y 34 sin dato. Las nuevas se leen como las 16 de antes
(peso frente a las otras búsquedas de moda, con la mediana de las 16 originales, para que sumar series no mueva las
que ya estaban), pero no entran al K-means: no tienen pasarela medida. Cable knit, tweed, capri y bermuda no
alcanzaron (pocos años útiles o serie plana) y siguen prestadas.

## 2026-10-20 · 2026 contaminado: todo corta en 2024, y el segundo plan de Trends

**El corte.** 69 de 70 series de Google Trends saltan en 2026 (mediana +99 %), y el ancla, trench coat, pica en
abril cuando siempre picó entre septiembre y febrero. Es la medición, no la moda. Ya se sacaba 2025 del pico y del
K-means; ahora todo el análisis termina en 2024: la señal (2022→2024), la cuota de cada corte de jean, El ciclo,
el pegado de series nuevas (cada una a su máximo hasta 2024) y lo que lee el asistente. 2025 y 2026 se dibujan
apagados, con punto hueco. `ANIO_F` no existe en el repositorio; la constante vigente es `ANIO_BASE = 2024`, y
`ANIO_G` (último año de la búsqueda) pasa de 2025 a 2024.

**Qué entró y qué no.** 19 de 34 términos del segundo plan; los descartes y por qué están en
`datasets/fuentes_y_descargas.md` para que se vea que se probaron. «bermudas» y «toile» quedan afuera porque miden
otra cosa, no por poco volumen: mejor poco dato correcto que mucho dato de otra cosa.

**Conteo.** Sobre 128 hojas: **75 directo, 40 prestado, 13 sin dato** (antes 58 · 36 · 34). Sin dato quedan el
tiro medio, ocho materiales (jersey, rib, french terry, piqué, lona, nylon, acrílico, crepe), toile de jouy, chevron
y los colores naranja y amarillo.

## 2026-10-20 · Nombres de taller, buzos partidos y el chat como herramienta

**La regla de nombres.** Si un diseñador no puede decir el nombre en voz alta en un taller y que le entiendan, no va
en la interfaz. Cada material lleva tres cosas: el nombre rioplatense (el título), el término de industria en
inglés (chico abajo) y una línea de qué es: «Frisa · french terry · Punto afelpado por dentro, la tela del buzo».
Corderoy, Polar, Crepé, Satén, Morley, Punto trenzado, Lycra. El jersey va sólo en remeras y vestidos y el crepé
sólo en vestidos y blusas: la tabla los dejaba pasar a pantalones (estaba mal cargada, no mal aplicada). Blazer,
capa y kimono tienen su propia lista.

**Fuera los contadores.** «4 cortes con dato» era contabilidad interna. Se quedan las etiquetas de procedencia de
cada tarjeta («mostrando: …»), que son la honestidad del dato.

**Buzos y Sweaters, por separado.** Buzos: hoodie, canguro con cierre, cuello redondo; los tres toman prestada la
serie «hoodie», que mide los buzos en general. Sweaters: cuello redondo, en V, polera y cardigan. Capa y kimono
quedan como secundarias de Abrigos, con su definición.

**El chat, herramienta de diseño.** Recibe el diseño armado, lee una imagen con CLIP y muestra lo que leyó para que
se corrija, trae el dato y la serie en cada respuesta y termina en cambios que se aplican con un botón
(`prompts/prompt_asistente_v2.md`).

**Accesorios y calzado.** No entran sin dato. El calzado sigue afuera por la decisión del 20/10 («no va a haber
calzado»). Para accesorios está el plan en `datasets/plan_exportacion_trends_3.csv` (gorra, piluso, tote,
cinturón de cuero, anteojos de sol), junto con «toile de jouy» para reemplazar a «toile».

## 2026-10-21 · Accesorios y calzado no entran, y el filtro de estación

**Se deshace la vuelta del calzado.** Lo probamos con 14 términos de accesorios y calzado (plan 3). Pasan 2, y son
demasiado genéricos para ser una decisión de diseño: «tote bag» y «sneakers». Los estilos concretos —guillerminas,
plataformas, chatitas, botinetas, botas texanas— están por debajo de la resolución de Google Trends a escala mundial,
y los que sí miden algo, como «sandals» y «sunglasses», miden la estación. Dos categorías con un término genérico cada
una son peores que no tenerlas: no entran a la app.

**El camino para medir el calzado es la pasarela, no la búsqueda.** El índice CLIP (`app/clip/`) ya tiene 14.000
looks embebidos: sumar un atributo es escribir sus frases y puntuarlo contra esos looks, sin bajar nada. Eso da
frecuencia en pasarela por temporada, que para calzado es mejor dato: un zapato de pasarela es una decisión de
diseño; una búsqueda de «sandals» en junio es alguien que quiere comprar sandalias. Pendiente: botas texanas,
botinetas, plataformas, mocasines, chatitas, guillerminas, zapatillas, piluso, gorra, cinturón ancho.

**Filtro nuevo: sólo estación.** Una serie que se mueve más dentro de cada año que entre años (amplitud estacional
media > 1,5 × rango del nivel anual, 2004–2024) mide el verano o el invierno, no la moda. Sandals pasaba todos los
filtros anteriores (máximo 46, 252 meses con señal) pero se mueve 20 puntos dentro del año y 11,6 entre años. Corrido
sobre todo lo incorporado, se caen tres: **capris** (8,6 contra 2,9), **cashmere** (10,0 contra 4,6) y **wool coat**
(7,1 contra 4,0). Capris parecía un ciclo completo, pero su forma es el verano repetido; vuelve a prestado del pantalón
largo. Cashmere y paño toman la serie de lana.

**Toile, otra vez.** «toile de jouy» volvió en cero absoluto en los 21 años, lo que confirma que «toile» (máximo 83)
medía tela y moldes de costura, no la estampa. Ya estaba afuera desde el plan 2; la hoja toma prestado del floral.
Studded se revisó con el mismo criterio: salta +104 % en 2026 como el resto y no es estacional (0,42); se queda.
Bermudas ya estaba afuera.

**Conteo.** Sobre 131 hojas: **71 directo, 48 prestado, 12 sin dato**.

**Calzado y accesorios, en Diseñar, sin inventar (21/10/2026).** A pedido del grupo, Calzado (zapatillas, botinetas,
mocasines, chatitas, sandalias, plataformas, guillerminas, botas texanas) y Accesorios (tote, piluso, gorra,
cinturón, anteojos de sol) aparecen como prendas en Diseñar, con dibujo y definición. Tienen dato propio sólo los que
pasan todos los filtros: **zapatillas, mocasines y tote**. Piluso quedó en 11 años útiles; sandalias y anteojos los saca
el filtro de estación; el resto es ruido o no tiene señal. Esos se ven como «sin dato directo»: se pueden explorar,
no se recomiendan, y no toman prestado de un hermano porque un estilo de calzado no dice nada de otro. El camino
para medirlos sigue siendo la pasarela (CLIP).

**Todas las series, en los gráficos.** El ciclo, las barras de Tendencias y el recorrido usaban sólo las 16 series
originales. Ahora suman cada hoja con serie propia (65 en total), con un filtro por grupo en El ciclo. Las nuevas
sólo tienen búsqueda: el recorrido lo dice.

## 2026-10-21 · GitHub Pages pasa a ser la app oficial

La cuenta gratuita de Netlify se quedó sin créditos y rechaza los deploys (automáticos y directos) desde el commit
`e2c4e4b`. GitHub Pages publica lo mismo en cada push y pasa a ser la URL oficial:
https://felipeberney-boop.github.io/ciclo/. Netlify queda como espejo, y es el único lugar donde corre la lectura en
vivo de IA-5 (necesita la función con la clave guardada); vuelve cuando se renueven los créditos o se pase a un plan
pago. «Preguntar» no depende de Netlify: usa la clave de cada uno desde el navegador.


## 2026-10-25 · IA-5 en vivo desde el navegador, y Netlify pausado

**Problema.** El pase a GitHub Pages había dejado roto el botón «Pedir lectura en vivo» de Recorridos. La app
seguía llamando a `/api/lectura`, la función de Netlify. En Pages ese POST devuelve 405, no 404, así que el aviso
previsto no aparecía y se veía «No se pudo leer.». La lectura en vivo, que es lo que separa la app de una
maqueta, no andaba en la URL oficial.

**Decisión.** IA-5 pasa a funcionar como «Preguntar», el patrón V2 de la clase: el navegador llama a Groq con la
clave que pega cada uno (`groq_key`, la misma en las dos pantallas). Si no hay clave, el botón la pide ahí mismo.
El servidor existía para no exponer una clave del proyecto; con la clave de cada usuario esa razón ya no aplica.
Lo que importaba de la función se conserva: el prompt se arma con texto fijo y números de la app, sin texto libre
de quien la usa, y la salida se valida (una de las tres acciones permitidas y una frase no vacía). Prompt nuevo:
`prompts/prompt_lectura_recomendacion_v4.md`.

**Lo que corregimos al pasarlo.** v3 decía que el peso en la búsqueda se medía «2023→2025», y el subtítulo de
«Qué gana y qué pierde terreno» decía «de 2023 a 2025». `terreno()` mide 2022→2024 desde el corte en 2024. Los dos
dicen ahora 2022→2024. La respuesta en vivo también suma el ícono de la señal, que le faltaba.

**Netlify.** `netlify.toml` y `netlify/functions/lectura.mjs` quedan en el repo con un aviso arriba: están
pausados, el deploy vivo es GitHub Pages y la app no los usa. Se dejan por si algún día hace falta un servidor.

**Cómo se probó.** Playwright en escritorio (1280) y teléfono (390), con Groq simulado: sin clave aparece el campo,
la clave se guarda y pasa a «Preguntar», la respuesta sale con su marca de interpretación, modelo y versión de
prompt, y un 401 muestra el aviso de clave rechazada. No hubo errores de JavaScript ni scroll horizontal. Con una
clave real falta probarlo una vez desde la URL publicada.

## 2026-10-25 · El K-means ya cortaba en 2024: verificado

El pendiente «recalcular el K-means sin el momento 2024–25» seguía apareciendo en las listas, aunque se había hecho
el 20/10. Lo verificamos: `codigo/recalcular_kmeans_sin_2025.py`, corrido con el CSV de capas de `datos_limpios/`
(nivel 2023–24, momento 2023–24 contra 2020–21, máximo hasta 2024, k=4 reentrenado), da **exactamente** las 17 filas
de `const KM=` de la app: nivel, momento y grupo, con diferencia 0. No hay nada que recalcular. El CSV de entrada no
está en el repo; vive en `datos_limpios/` de la carpeta de Drive del grupo, y hace falta para repetir esta prueba.

## 2026-10-25 · Calzado por pasarela con CLIP: la prueba chica

**Qué probamos.** Antes de sumar el calzado a Diseñar, una prueba sin tocar la app (`codigo/probar_calzado_clip.mjs`):
10 estilos (los 8 de Diseñar más botas altas y stilettos), dos frases y tres plantillas cada uno, puntuados contra los
14.000 looks ya embebidos. Cada look va al estilo más parecido. Después miramos a mano los 8 looks más seguros de
cada estilo.

**Qué vimos.** CLIP no mira el zapato: mira el look entero y adivina el zapato por el estilo de la ropa.

| Estilo | Los 8 más seguros | Qué está leyendo |
|---|---|---|
| Zapatillas | 8 de 8 con zapatillas | streetwear (buzos, camperas deportivas) |
| Botas texanas | 7 de 8 | el look western (sombrero, flecos, denim) |
| Botas altas | 6 de 8 | botas, pero también pantalón de cuero |
| Botinetas | 5 de 8, con confianza muy baja (7 looks ≥ 0,5 en 14.000) | botas de cualquier altura |
| Mocasines | 5 de 8 | sastrería de hombre |
| Sandalias | 4 de 8 | ropa de verano y piel a la vista |
| Chatitas | ninguna | «ballet»: tutús y bailarinas |
| Plataformas | ninguna; se queda con 21–31 % de los looks sin seguridad | es el cajón de lo que no encaja |
| Guillerminas | ninguna | ruido |
| Stilettos | no se ven los pies | vestidos de noche |

**Qué significa.** Para los estilos atados a una forma de vestir (zapatillas, botas texanas, botas altas), la
frecuencia en pasarela es usable, siempre como *interpretado*. La de zapatillas, por ejemplo, va de 2,7 % de los looks
en 2010 a 9,7 % en 2019 y 11 % en 2021, y baja a 8,9 % en 2023. Pero lo que mide es «looks de estilo deportivo», no
«zapatillas», y hay que decirlo así. Para chatitas, plataformas, guillerminas y stilettos, CLIP sobre el look entero
no sirve: haría falta recortar los pies de cada foto, y eso sí obliga a bajar las imágenes.

**Pendiente de decidir, no de programar.** La señal exige al menos una serie medida y CLIP es interpretación, así que
el calzado leído por pasarela saldría igual como «Sin recomendación». Las opciones son: (a) mostrarlo sólo como
frecuencia en pasarela, sin señal; (b) cambiar la regla para el calzado; (c) dejarlo afuera. Hasta decidir, no
entra a la app.

## 2026-10-26 · Calzado: la pasarela como frecuencia, sin señal

**Decisión del grupo.** De las tres opciones que quedaron abiertas el 25/10, el calzado se muestra como
**frecuencia en pasarela, sin señal**, y se queda en la app. Cada tarjeta de calzado en Diseñar suma una línea
«Pasarela», marcada como *interpretado · CLIP*:

- **Zapatillas y botas texanas**, los dos estilos que pasaron la revisión a mano, muestran la parte de los looks de cada
  año (2010–2023) con una curva punteada, la convención de lo interpretado. Dicen qué está leyendo CLIP: looks
  deportivos y el look western. Zapatillas: 2,7 % en 2010, máximo 11,0 % en 2021, 8,9 % en 2023. Botas texanas: entre
  0,2 % y 3,0 %, es decir, entre 2 y 30 looks por año, y hay que leerlo con eso en mente.
- **Los otros seis** dicen por qué la pasarela no los puede medir, en lugar de dejar el lugar vacío.

La señal no cambia: sigue saliendo sólo de la búsqueda (zapatillas y mocasines). Los datos están en
`const CALZ_PAS=` y en `datasets_procesados/ciclo_calzado__pasarela_clip.json`, y salen de
`codigo/probar_calzado_clip.mjs`.

**Lo que había que alinear.** El chat tenía una regla que decía «CICLO no tiene calzado ni accesorios» y, a la vez,
recibía las fichas de calzado en DATOS. Ahora tiene prompt v3 (`prompts/prompt_asistente_v3.md`) y un
`app/llm/ciclo_datos.md` regenerado, con la línea de pasarela de cada estilo. La vista Método y el readme dejan de
decir que el calzado queda afuera y explican cuánto se mide.

## 2026-10-26 · Zoe Dottori Greco deja el grupo

Se saca su nombre de los materiales vigentes: la lista de integrantes del readme, el pie de la portada de la app y el
readme de las series, que la nombraba como contacto de la carpeta de Drive. Las láminas de la Entrega 2 y las copias de
versiones anteriores de la app quedan como se entregaron, porque registran quién hizo esas entregas. No era
colaboradora del repositorio de GitHub ni autora de ningún commit, así que ahí no había nada que sacar.

## 2026-10-26 · El Zara de febrero 2024 tiene fuente: MIT

Era la única fuente sin verificar, porque nadie del grupo guardó el link. «DATASETS LINKS», en el Drive, no lo tiene.
Las fichas de Kaggle se arman en el navegador y no se pueden leer automáticamente, así que consultamos la API pública
(`/api/v1/datasets/view` y `/list`) de los cinco datasets de Zara con columnas parecidas. Coincide uno solo:
«ZARA Sales» (`xontoloyo/data-penjualan-zara`). Es un `zara.csv` de 83.147 bytes, el mismo tamaño (81 kB) que «FEB
2024 - ZARA» en el Drive, subido el 27/02/2024, ocho días después del scrape del 19/02. Licencia **MIT**. Los otros
cuatro son de 2025 y traen un CSV de 6,5 MB o sólo tableros de Power BI y PDF. Después lo confirmamos con la copia del
Drive: 83.147 bytes exactos, 252 filas, 228 SKU y todas del 19/02/2024. Con esto, las fuentes del proyecto tienen
todas su licencia revisada.

## 2026-10-26 · Fuera la portada vieja; CICLO abre el cambio de perfil

**El síntoma.** «Calzado y accesorios no aparecen en prendas». En Diseñar sí aparecen: los 8 de calzado y los 5 de
accesorios, con dibujo, definición y «sin dato directo», en los tres públicos y a 1400 y 393 px (verificado con
Playwright, local y en GitHub Pages). `dzVisible` no mira el dato: sólo esconde lo marcado `solo: 'mujer'` cuando se
diseña para hombre. Lo que no tenía calzado era la **portada vieja** («Empezá por una prenda / El índice»): un menú
escrito a mano en septiembre con siete prendas, al que se llegaba tocando la marca CICLO y del que no se podía salir
sin el botón atrás del navegador (ni `abrirGate` ni `leerLink` la aceptaban como destino).

**Decisión.** La marca CICLO abre el cambio de perfil, igual que «Cambiar perfil» en el menú: dos entradas al mismo
lugar, y al confirmar vuelve a la vista donde estabas. `v-portada` sale del HTML, del CSS y de la lista de vistas; un
link viejo a `#portada` cae en las tres preguntas. Lo que la portada decía y no estaba en otro lado se muda: la bajada
(«Cruzamos 1,28 millones de looks…», ahora con veintiún años de búsqueda, 2004–2024, por el corte) y la firma de la
materia, los autores y los docentes van al pie del gate; la materia y los autores, también al colofón de cada vista.
La versión anterior quedó en `diseno/prototipos/versiones_de_la_app/app_2026-10-26_d589243.html`.

## 2026-10-26 · El calzado, contado como resultado

Probamos dos caminos independientes y el calzado sigue casi sin medir. Eso dejó de ser un pendiente: es un resultado,
y Diseñar es el lugar donde lo encuentra quien quiere diseñar unas botas texanas.

- **En cada tarjeta** de calzado y accesorios, debajo de «sin dato directo», va por qué no entra la búsqueda
  (`const CALZ_BUSQ=`, de `datasets/trends_lotes/informe.md`) y, en calzado, por qué no la mide la pasarela.
- **Al pie del paso**, «Lo intentamos dos veces»: estilo por estilo, qué dijo Google Trends (21/10), qué acertó CLIP
  en sus 8 looks más seguros (25/10) y qué queda. Señal para zapatillas y mocasines; frecuencia interpretada para
  zapatillas y botas texanas; cinco estilos (botinetas, sandalias, chatitas, plataformas, guillerminas) que no mide
  ninguna de las dos fuentes. Con los criterios del filtro y el camino que falta: recortar los pies de cada foto.
- **Método** suma una fila «Calzado · dos intentos» con los números, en lugar de una frase al final.
- El chat recibe el motivo de la búsqueda en cada ficha de calzado y accesorios (`codigo/armar_datos_llm.js`).

Corrección de paso: el título de cada panel de Diseñar se pisaba con el borde superior de las tarjetas cuando no había
bajada; ahora hay aire entre los dos.

## 2026-10-26 · El semáforo, otra vez: la tendencia en negro y la señal con su palabra

**Lo que quedaba.** No había ninguna recomendación ni ningún «gana presencia» en rojo, y ningún color de estado escrito
a mano (grep limpio). Pero `señal()`, cuando un atributo no tiene etapa del K-means, devolvía verde o rojo con la
palabra «Gana/Pierde presencia»: las 65 tarjetas de El ciclo, las barras de «Qué gana y qué pierde terreno» y la mitad
de las tarjetas de Diseñar se pintaban con el color de la decisión para decir un dato. En la misma fila de estampas
convivían «▼ Salir» y «▼ Pierde presencia» en el mismo rojo. Es lo que el 20/10 ya habíamos sacado.

**Decisión.** Dos funciones, dos cosas. `tendencia(d)` describe: ▲ gana, ■ estable, ▼ pierde, en tinta; la usan El
ciclo y Tendencias. `señal()` decide: sin etapa del K-means, la tendencia decide y lo dice con la palabra de acción
(Entrar, Esperar o Explorar, Salir), y el porqué lo aclara («sin etapa en el K-means: decide si gana o pierde terreno
afuera»). Si la tendencia la leyó CLIP, describe y no recomienda: es interpretación, y la regla de evidencia ya decía que
CLIP solo no alcanza.

**El oscuro.** El bloque editorial apagaba `--accent`, `--alert` y `--ok` con `:root`, pero el oscuro original los
definía con `:root:not([data-theme="light"])`, que pesa más: en oscuro volvían el lavanda (links, rótulos, el punto de
la pista de etapa, el logo al pasar el mouse), el rosa (bordes de las notas) y el verde. Ahora los dos bloques oscuros
del final los redefinen. Los links sin clase dejan el azul del navegador y los campos tienen foco en tinta.

**Cómo se verificó.** Playwright en las 11 vistas, 1400 y 393, claro y oscuro: todo elemento con color fuera de un
`s-<estado>` es una serie de gráfico, un punto del K-means o la paleta de una prenda.

## 2026-10-26 · Retornos hasta 2024, una sola etapa por atributo y las cifras que no coincidían

**Retornos se apoyaba en 2025.** «Lunares vuelve cada seis años: 2013, 2019, 2025» salía de `const RETS=`, una serie
cruda normalizada al máximo de 2025: justo el año que el resto de la app declara contaminado por el salto de medición
de Google. Además contradecía a El ciclo, que con la serie corregida decía «siete años» para lunares. Ahora Retornos
se calcula en vivo con la misma serie (`GREL`, 2010–2024), la misma regla de pico (`cicloDe`: un máximo que se despega
15 puntos de lo que lo rodea) y una condición más: los dos picos tienen que caer dentro de la serie, porque un pico en
el primer año corregido pudo ser anterior. Resultado: 10 de 65 atributos con retorno medido, uno con tres picos
(plisado, 2012 · 2015 · 2020); lunares 2012 → 2019, animal print 2012 → 2020. Corset y kimono, que estaban en la lista,
tienen un solo pico hasta 2024: salen. 2025 se dibuja apagado, con punto hueco, como en el resto. `RETS` deja de existir.

**Dos etapas para el mismo atributo.** La pista de las fichas de Tendencias mostraba la etapa estimada sobre el
catálogo sintético de Zara: lunares «saturada», cuero «pico», mientras El modelo los pone «en retorno». Ahora, si el
atributo está en el K-means, la pista muestra esa etapa; si no, la estimada; y debajo dice cuál es («K-means · pasarela
× búsqueda» o «estimada · catálogo sintético»). En la ficha abierta, el K-means va primero.

**Cifras.** Método decía silhouette 0,37 (la de antes de reagrupar los jeans; la vigente es 0,32 con k=4) y «35 términos
… 2004–2025» para la búsqueda (son 65 series, cortadas en 2024). El pie decía «Google Trends · 49 términos» y
«Reddit · 4.857 menciones», una cifra sin origen: la documentada es 4.404 posts, 2012–2025. Buscar por imagen decía
«ninguno de los 18»; CLIP lee 17. «Última lectura» pasa del 23/09 al 21/10, el día del último lote de Google Trends.

## 2026-10-26 · CLIP en Preguntar: el mismo umbral que Buscar por imagen, y el progreso a la vista

**Una foto, dos respuestas.** Para la misma foto, Buscar por imagen decía «No determinado: ningún atributo pasa 0,35»,
y Preguntar armaba cuatro chips desde 0,12 y se los pasaba al modelo como «CLIP leyó… confirmado por el diseñador»,
aunque nadie había confirmado nada. Ahora las dos vistas usan `CLIP_UMBRAL = 0,35` (el de la validación,
`prompts/prompt_consulta_por_imagen_v2.md`). Por debajo, Preguntar dice cuál fue el más cercano y no le pasa nada al
modelo. Cada chip muestra su probabilidad, y el prompt dice lo que pasó de verdad: «más de 0,35; el diseñador lo vio y
no lo sacó».

**La espera.** La primera consulta baja 7 MB de índice y 89 MB de modelo: con 4G lento son unos 40 s y unos 7
minutos, y sólo se veía un texto fijo. En Preguntar, durante el índice no se veía nada, porque el aviso se escribía en
la otra vista. Ahora las dos bajadas cuentan megas («Bajando el modelo CLIP: 34 de 89 MB»), en la vista que las pidió, y
Preguntar avisa el peso antes de elegir la foto, como ya hacía Buscar por imagen. Al abrir la app no se baja nada de
`clip/`: se midió en la URL publicada (1,7 s hasta poder usarla con 4G lento, 3,8 s con 3G).

**«El dato».** Los atributos que nombraba la respuesta y no tenían serie desaparecían sin aviso, y la columna de la
señal salía vacía, porque el resumen de DATOS trae `etapa` y `afuera`, no `señal`. Ahora hay una fila por atributo:
mini-gráfico con sus años, o «sin serie de búsqueda», y la etapa del K-means con el número afuera.

**Cómo se probó.** Playwright de punta a punta, con CLIP real en el navegador y Groq simulado: un trench del índice da
Trench 0,50 y Blazer oversize 0,42, que llegan como chips y al prompt; una foto ambigua (Y2K 0,33) no le pasa nada al
modelo; la respuesta trae palabra, serie y una acción que cambia el diseño y abre la ficha. Con una clave real de Groq
falta probarlo una vez desde la URL publicada.

## 2026-10-26 · El celular, en serio

Lo revisamos a 393 px en las once vistas, claro y oscuro. No había scroll horizontal y los botones daban para el
pulgar, pero:

- **Gráficos ilegibles.** Marcas, el retraso y los jeans por corte (El ciclo), el K-means y la curva de Retornos se
  achicaban al ancho del teléfono y sus rótulos quedaban en 3 a 7 px reales. En el celular ahora conservan un ancho
  donde ningún rótulo baja de unos 9 px y se deslizan de costado dentro de su caja, con un aviso «Deslizá el gráfico
  →». Hizo falta `min-width: 0` en sus contenedores de grilla: sin eso, la página entera se ensanchaba a 958 px.
- **El ciclo medía 22.000 px** (26 pantallas) antes de llegar al gráfico, y abajo repetía los 65 atributos como botones.
  Ahora muestra doce tarjetas y «Ver los 65 atributos»; la lista repetida queda plegada en «Ver otro atributo». La
  tarjeta elegida queda marcada al tocarla (antes la marca no se movía). Pasa a 10.200 px en el celular y a 6.000 en
  escritorio.
- **El menú** era un carril de 762 px en 361 que escondía Preguntar, Más y Cambiar perfil sin ningún aviso. Ahora va en
  dos renglones, todo a la vista, con links de 44 px de alto.
- **Los pasos de Diseñar** ocupaban tres renglones con flechas sueltas (una pantalla entera antes del contenido). En el
  celular van en una fila que se desliza, con el paso actual centrado; en escritorio entran los diez en una fila.
- **La tabla de El modelo** medía 552 px en una caja de 517 con scroll invisible: la columna Grupo parecía cortada
  («Saturac», «En reto»). Ahora entra.
- Tres textos decían «2004–2025» para la búsqueda (el epígrafe del retraso, la lista de capas y el detalle de
  Tendencias); dicen «hasta 2024».

Verificado con Playwright: ancho de página igual al del teléfono en las 44 combinaciones (11 vistas × 2 anchos × 2
temas), sin errores de JavaScript.

## 2026-10-26 · Las hojas sin dato: cuatro préstamos y ninguna tarjeta vacía

**El conteo estaba viejo.** El 21/10 decía 131 hojas: 71 directo, 48 prestado, 12 sin dato. Con calzado y accesorios en
Diseñar, contado con la misma función de la app (`dzSeñal`), eran 133: 74 medidas, 38 prestadas y 21 sin dato. Diez de
esas 21 son calzado y accesorios, que no piden prestado por decisión (un estilo de calzado no dice nada de otro) y
ahora cuentan sus dos intentos.

**Cuatro préstamos con pariente razonable**, con el precedente de la gabardina, que se lee con el trench:
- chevron ← espiga: el mismo zigzag sin el corte en el vértice; «chevron print» fue ruido.
- frisa ← buzos: es la tela del buzo.
- jersey ← remera: es la tela de la remera.
- acrílico ← lana: la imita en el punto, como el cashmere y el paño.

**Quedan sin dato, con dibujo y definición:** tiro medio, morley, piqué, lona, nylon y crepé. Ninguno tiene un pariente
que diga algo de él. El morley es la tela del puño y de la musculosa; pedirle prestado a la musculosa sería elegir una
de sus dos prendas.

**Ninguna tarjeta vacía.** Las 24 estampas no tenían definición (el campo no existía) y «Liso» era un rectángulo de
color sin texto. Ahora todas dicen qué son (`DEF_ESTAMPA` en `codigo/taxonomia.py`). Liso sigue siendo la muestra
lisa en tu color, porque eso es.

**Conteo nuevo:** 133 hojas, 74 medidas, 42 prestadas, 17 sin dato (10 de calzado y accesorios).

## 2026-10-26 · Los jeans por corte, hasta 2024 y con el reagrupado

Al regenerar las capturas apareció que «Los jeans, por corte» seguía con números de antes del reagrupado del 20/10 y
con 2025 adentro. El gráfico llegaba a 2025 («Amplios 47 %») y marcaba a mano «2021: el amplio pasa al ajustado». Los
textos decían que los amplios pasan «del 13 % en 2012 al 55 % en 2025» y que «adentro de los amplios» el recto de tiro
alto ya cae, pero desde el reagrupado ese término cuenta en los medios.

Con `JE` vigente y el corte en 2024: los amplios pasan del 5 % (2012) al 41 % (2024) y cruzan al ajustado en 2024 en la
web y en 2021 en Google Shopping. El cruce ahora se calcula. Adentro de los amplios suben los cuatro (baggy, wide leg,
barrel y relaxed tienen su máximo en 2024). La historia de «mirar adentro del grupo» pasó a los medios: el recto de tiro
alto picó en 2021 y cae (17 → 10), mientras straight, bootcut y flare están en su máximo. Los tres gráficos chicos
también cortan en 2024, y la leyenda del recorrido dice «2010–2024, 2025 apagado».

## 2026-10-26 · Tendencias pasa a ser la pantalla principal

**Decisión del grupo.** Lo principal de CICLO es ver qué está en tendencia y moviéndose; Diseñar es una función de la
app, no la puerta. El menú queda Tendencias · Diseñar · El ciclo · Buscar por imagen · Preguntar (numeradas 01, 02, 03 en
ese orden). La app sigue abriendo en las tres preguntas, porque el perfil decide qué recomendar, y al contestarlas lleva
a Tendencias. La marca CICLO lleva a Tendencias desde cualquier vista (en las tres preguntas no saltea nada); «Cambiar
perfil» sigue volviendo a las preguntas. La versión anterior quedó en
`diseno/prototipos/versiones_de_la_app/app_2026-10-26_2b2e1f1.html`.

**El espejo de Netlify.** Seguía mostrando la versión de octubre, con la portada vieja sin calzado, y es fácil entrar
por error. Netlify rechaza los deploys por falta de créditos y no se puede actualizar desde acá; `netlify.toml` suma una
redirección 301 de todo a la app oficial, que se aplica en el próximo deploy que Netlify acepte.

## 2026-10-26 · La ficha de Tendencias recomendaba con datos de demostración

**El problema.** Con Tendencias como pantalla principal, la ficha abierta de cada atributo recomendaba con
`consejo(cliente, t.et)`: la etapa estimada sobre el catálogo sintético de Zara 2018–22. El cuero decía «K-means: en
retorno» arriba y «Entrar: está en pico, es el último tren» abajo, para fast fashion. Ahora la recomendación sale de
`señal()`, como en el resto de la app: la etapa del K-means y la regla de tu perfil (cuero, fast fashion: Esperar; nicho:
Entrar); si no está en el modelo, la tendencia de su serie (rayas y gamuza: Entrar); si no tiene ninguna de las dos,
«Sin recomendación» (corazones, punto, geométrico, liso). Verificado en las doce fichas con dos perfiles. La «Lectura»
de cada ficha es un texto que escribimos nosotros: dejó de llamarse «Lectura de la IA».

**Cifras que se presentaban como medidas.** En Método, la paleta de cada atributo y el chi² estampa × color (782,6) salen
de Zara 2018–22, el archivo que el 08/09 declaramos sintético: pasan a «demostración». «Grupo en liquidación: 1.814
productos de 8 marcas» no tiene fuente en ningún documento del repo: pasa a «sin verificar». El subtítulo de Tendencias
decía «doce atributos leídos en los catálogos de nueve marcas»; ahora dice qué parte es medida y cuál de demostración.
El guion de la presentación (`entregas/entrega_3/presentacion_guion.md`) sale con estas correcciones.

## 2026-10-27 · Una sola presentación: la web

La presentación de la Entrega 3 existía en dos formatos: la web (`app/presentacion/`) y 22 láminas en Figma Slides,
con un prototipo navegable en Figma para embeber. La referencia que dio la cátedra (el making of de Valonia) es una
página web, y mantener dos formatos a una semana de la entrega duplica el trabajo.

**Queda la web como única presentación.** Las Slides y el prototipo de Figma salen del readme y del historial. El
prototipo no se actualiza: ya no coincidía con la app, y una réplica en Figma vuelve a quedar vieja con el próximo cambio. El prototipo navegable es la app publicada. Los
archivos de Figma de las Entregas 1 y 2 siguen enlazados como registro de esas entregas.

## 2026-10-27 · La capa de uso: navegar como una herramienta profesional

Referencia: stytrix.com (diseño de ropa con IA). Lo que la hace fácil de navegar no es el color sino el orden: un
encabezado de una línea, el menú en letra legible, cada herramienta en una tarjeta con lo que hace y un dato, y un
solo botón oscuro. CICLO tenía el menú en mayúsculas espaciadas de 10,5 px, cuatro vistas escondidas detrás de «Más»
que se desplegaban en la misma línea, y el menú visible durante las tres preguntas de entrada.

**Qué se tomó.** Encabezado fijo de una línea (CICLO, secciones, «Cambiar perfil» como botón negro). Lo que se toca
—menú, botones, filtros— pasa a Archivo de 14 px en minúscula; la mono chiquita queda para etiquetas y datos. «Más»
abre un panel de cuatro tarjetas (qué hace cada vista, un dato con su fuente, «Abrir →»). En el celular, un botón
«Menú» abre la lista entera a pantalla completa. Tarjetas con esquinas y una sombra al pasar el mouse. Una línea
de lectura arriba y un botón para volver. Método pasa de tabla de 26 filas a acordeón: la tabla sigue en el HTML.
Durante la entrada no se ve el menú: un solo camino a la vez.

**Qué no se tomó.** El naranja: en CICLO el color es sólo la señal (Entrar, Esperar, Salir), y unas pastillas o
botones naranjas competirían con ella. Las cifras de marketing sin fuente («80 % más productividad»): cada pastilla
de CICLO lleva un dato real y de dónde sale. Testimonios, precios y newsletter no aplican. La estética de revista
(Bodoni en los títulos, crema, negro y blanco) se queda: el cambio es de uso, no de identidad.

Se desestimó rediseñar todo a lo Stytrix: a una semana de la Entrega 3 dejaba la app y la presentación a medias. La
versión anterior quedó en `diseno/prototipos/versiones_de_la_app/app_2026-10-27_7e5ebfd.html`.

## 2026-10-27 · La presentación pasa a ser un making of

La presentación web tomaba la estética de la referencia de la cátedra (el making of de Valonia) pero no su
estructura: era una presentación de resultados. Ahora cuenta el proceso, alrededor de tres preguntas, cada una con
lo que pedimos, el pivot y lo que quedó en pie: **¿Se puede predecir?** (no: cuatro métodos y VISUELLE; queda leer el
presente), **¿Qué se puede medir?** (2026 contaminado, el trench en abril, toile y el filtro de estación) y **¿Cómo lo
usa un diseñador?** (el paso a paso, la ensalada de frutas, el rojo que volvía, el calzado y la capa de uso).

**Las citas son textuales.** Salen de las transcripciones de Claude Code del 13/10 al 27/10, con la ortografía
corregida y las palabras intactas; «(…)» marca un corte. Las de septiembre no existen: el repositorio y las
transcripciones arrancan en octubre. Lo que no tiene cita va como texto, en tercera persona, sin comillas. Algunos
pedidos son textos largos que se pegaron en la conversación; van como pedidos de Felipe porque así se enviaron.

**Dos correcciones de contenido.** «Validado contra Amazon, Google Shopping y Lyst» no se sostiene: atributo por
atributo, contra Amazon no hay correlación (n = 11). La lámina dice «coincide con Lyst», y los casos de Amazon van a
las notas. «26 términos descartados» tampoco se pudo reconstruir con un criterio único; la lámina habla de toile y
de las sandalias, con sus números.

**Así de simple.** Una idea por lámina, cuerpo de 25 palabras como máximo, tres números como máximo; el resto, en las
notas del orador (tecla N). Monocroma: el color sólo aparece en la lámina que explica la señal.

**Para la Entrega 4.** Todo el contenido es una lista (`LAMINAS`) que se dibuja con los mismos componentes
(encabezado, fila de diálogo, imágenes, visual). Sumar una lámina es agregar un objeto: la numeración, los puntos de
la barra y los links (`#id`) salen solos, y el id no cambia aunque cambie el orden. La versión anterior quedó en
`diseno/prototipos/versiones_de_la_presentacion/`.

## 2026-10-27 · «Gana presencia», en verde

A pedido de Felipe, la palabra y la flecha de «▲ Gana presencia» van en el verde de Entrar, para que se lea de un
vistazo que es buena noticia. Es una excepción acotada a la regla del 26/10 (la tendencia describe en tinta y el
color es de la decisión): sólo cambia el texto de «gana presencia» (El ciclo, las fichas de Diseñar leídas por CLIP).
El mismo día, también a su pedido, «▼ Pierde presencia» pasa al rojo de Salir. «■ Estable» sigue en tinta, y las barras de «Qué gana y qué pierde terreno», también. Verificado
en claro y oscuro. La versión anterior quedó en `diseno/prototipos/versiones_de_la_app/app_2026-10-27_ecf1ad7.html`.

## 2026-10-27 · La hipótesis, reformulada, y la prueba del jurado

**Por qué no se comprobaba.** La hipótesis de la Entrega 1 juntaba tres afirmaciones. Que la pasarela adelanta a la
búsqueda: rechazada a escala anual (13/10). Que se puede predecir: rechazada (cuatro métodos, VISUELLE). Que se puede
identificar la etapa: nunca se puso a prueba, porque no existe una etapa «correcta» con la cual comparar. Las
coincidencias con Lyst eran ejemplos elegidos después de ver el modelo, no una prueba.

**Lyst como prueba formal (B): descartada antes de correrla.** Las 19 señales son todas de subida, sólo dos o tres
corresponden sin interpretación a atributos del K-means (cargo, jeans baggy), las elegimos nosotros y son de años
distintos al corte del modelo (2024), que no se puede recalcular a 2021 o 2022 sin el CSV del Drive. Un p-valor sobre
dos casos sería maquillaje. Lyst queda como ilustración.

**La prueba del jurado (A).** Hipótesis reformulada: el K-means ubica cada atributo en una etapa que coincide con la
que le asignan, a ciegas, personas que trabajan en diseño de moda, más de lo que daría el azar. No dice que sirva
para predecir. Diseño, etapas del modelo congeladas y criterio de decisión en `datasets/jurado/preregistro.md`,
commiteado **antes** de juntar respuestas: si el jurado no se pone de acuerdo entre sí (kappa < 0,20) la prueba no
concluye; si se pone de acuerdo, H se sostiene con p < 0,05 (permutación de las etapas del modelo) y se rechaza si no.
Formulario en `app/jurado/` (no muestra nada de CICLO, orden al azar por persona); evaluación en
`codigo/evaluar_jurado.py`, probada con dos jurados inventados (uno parecido al modelo: se sostiene, p = 0,0001; uno al
azar: no concluye). Las respuestas de prueba no están en el repo.

## 2026-10-27 · La hipótesis, con Reddit: se sostiene para lo que sube

Las entrevistas del jurado dependían de conseguir personas; se buscó un testigo que no las necesitara. Reddit no entra
en el K-means y tiene serie para 14 de los 17 atributos. Preregistro y script commiteados antes de calcular
(`datasets/pruebas/prueba_reddit_preregistro.md`, `codigo/prueba_reddit.py`, commit `0fa8956`); el momento en Reddit
se mide con la misma fórmula que el modelo usa para la búsqueda. Declarado: al buscar los datos se vieron por arriba.

**Resultado: se sostiene (η² = 0,88, p = 0,0013).** Los tres atributos que el modelo pone en ascenso o pico (Y2K,
cargo, jeans baggy) son los tres que más crecen en Reddit. Robustez por rangos, agregada después: p = 0,047. Lo que
**no** se sostiene: retorno y saturada no se distinguen en Reddit (p = 0,88).

**Hipótesis, como queda.** Cruzando pasarela y búsqueda, CICLO distingue los atributos que suben de los que no, y esa
lectura coincide con una fuente que el modelo no vio. No distingue con respaldo externo entre «saturada» y «en
retorno», y no predice. El formulario del jurado, su preregistro y su script se borraron el mismo día (quedan en el historial de git, commit `47b0d61`): la prueba con Reddit los reemplaza.

La prueba con Reddit se suma el mismo día al making of (lámina «Lo que sube, sube afuera», al cierre del arco ¿Se puede
predecir?) y a Método (fila «¿La etapa coincide con afuera?», con lo que se sostiene y lo que no).

## 2026-10-27 · Como si Apple vendiera ropa

**Por qué.** Iván Fardjoume, docente de la cátedra, seguía viendo la interfaz «muy IA». Tres variantes (revista,
revista suave y estudio) no convencieron. Iván nos pasó como referencia https://www.shadcn.io/blocks?page=2, el sitio
donde está el DESIGN.md con el sistema de diseño de Apple (https://www.shadcn.io/design/apple). Sobre esa referencia
Felipe definió qué tenía que ser CICLO: «como si Apple vendiese ropa y un software de hacer ropa encontrando
tendencias, que es lo que es CICLO». Encaja con la tesis de siempre: la interfaz se corre para que hablen las prendas.

> **Atribución corregida el 03/11/2026.** Esta entrada decía «Felipe eligió el sistema visual de las páginas de
> producto de Apple». La referencia vino de la cátedra (Iván), y lo nuestro es la adaptación: qué se tomó, qué no y cómo
> se implementó. Las capturas de la referencia están en `diseno/referencias/`.

**Qué cambió.** Una capa nueva al final del CSS («capa Apple»): tipografía del sistema (SF Pro en Mac e iPhone, Inter
en el resto), lienzo gris perla #f5f5f7, tarjetas blancas de 18 px sin sombra, títulos centrados en semibold con
bajada como tagline, ningún rótulo en mayúsculas espaciadas, píldoras, encabezado fino y translúcido, Diseñar como un
configurador (lo elegido, con borde azul) y un bloque oscuro para «qué gana y qué pierde terreno». Las fichas de
Tendencias pasan a ser tarjetas separadas. Siempre en claro: `data-theme="light"` apaga el oscuro automático. La
presentación toma el mismo estilo y suma una lámina con este pivot.

**La regla de color, ampliada.** Hasta hoy el único color de interfaz era la señal. Ahora hay uno más, el azul
(#0066cc), y significa una sola cosa: «se puede tocar». Verde, ámbar y rojo siguen siendo sólo la señal, con su palabra.

**Lo que no se tomó.** Ni el logo ni el nombre de Apple: es su sistema, no su marca. Ni su fotografía de producto: las
fotos de pasarela no tienen licencia, así que las prendas siguen dibujadas.

Versiones anteriores: `diseno/prototipos/versiones_de_la_app/app_2026-10-27_c639966_antes_de_apple.html` y
`diseno/prototipos/versiones_de_la_presentacion/`. Capturas regeneradas; la del modo oscuro se reemplaza por el panel «Más».

## 2026-10-27 · De Tendencias a Diseñar, en un clic

Tendencias era para mirar; ahora es la puerta a diseñar. Todo lo que muestra abre su ficha con el gráfico de su
serie: las 12 fichas, las barras de «qué gana y qué pierde terreno» (llevan al recorrido de El ciclo) y los colores de
cada ficha. Arriba del gráfico, un botón «Diseñar con este corte / material / estampa / color · nombre →».

**Cómo entra.** El botón arma el mismo estado `dz` que el recorrido a mano y entra por `mostrar('disenar')`; nada de
camino paralelo. Lo clickeado queda como atributo fijo (`dz.fijo`), con una línea arriba de los pasos y «Quitar ×».
Un corte abre en pantalones → largo → ese corte y sigue desde el tiro; un material, una estampa o un color abren en el
paso de prenda, con sólo las prendas (y los tipos) que lo admiten, y su propio paso se saltea. Al cambiar de prenda,
el fijo se vuelve a aplicar. El link de Diseñar ahora lleva el estado (`dz`, `paso`, `fijo`): se comparte igual que
el de una ficha.

**De qué hoja sale cada cosa.** Las 65 series encuentran su hoja por los campos que ya tenía la taxonomía (`rec`,
`serie`, `km`, `clip_jeans`); «Buzo / athleisure» va a la prenda Buzos. Los tres grupos de corte de Tendencias (amplio,
recto, ajustado) abren en su corte más buscado (baggy, straight, skinny) y el botón lo nombra. «Corazones» y
«Geométrico» no están en el vocabulario de Diseñar: su ficha lo dice en lugar del botón.

## 2026-10-27 · El chat no se queda en el «no lo tengo medido» (prompt v4)

A «¿qué material está de moda ahora?» el chat contestaba que no lo tenía medido y ahí terminaba. Dos causas, y se
arreglaron las dos.

**Los datos no le llegaban.** Las señales de materiales sólo entraban si ya había una prenda armada, y la sección de
colores por corte de `ciclo_datos.md` no entraba nunca. Ahora, ante una pregunta general por material, estampa, corte,
tiro o detalle sin diseño, recibe los cinco que más suben y los tres que más caen con dato propio; y recibe los colores
del corte o la prenda que nombra. `ciclo_datos.md` se regeneró: el corte de 2024 trae sus números (69 de 70 series, el
trench en abril), y de paso recogió el arreglo de los jeans por corte del 26/10, que no había llegado al archivo.

**El prompt lo mandaba a decir que no.** v4 (`prompts/prompt_asistente_v4.md`): nunca decir que se tiene un dato que
no se tiene (cada número tal cual, con su unidad: si DATOS dice puntos, son puntos); y nunca quedarse en el «no»: decir
qué falta y contestar con lo más cercano con la jerarquía de préstamo de la app (hermano → padre → atributo suelto),
diciendo qué se muestra en lugar de qué. «Ahora» o después de 2024: el corte en una frase y lo último medido. Siempre
termina en algo accionable. Sólo sin nada cercano dice que no y ofrece una pregunta parecida.

**Prueba.** `codigo/probar_asistente.js` hace seis preguntas reales a la app (material ahora, color para un jean
baggy, botinetas, 2027, falda de cuero, lunares). Necesita una clave de Groq; las respuestas van a
`datasets/pruebas/asistente_v4_respuestas.md`.

## 2026-10-27 · El estado de la hipótesis, en un solo lugar

`hipotesis.md` ordena en tres columnas lo que nos van a preguntar: verificado (Reddit con prueba formal y CLIP; Amazon,
Google Shopping y Lyst como casos coherentes sin prueba formal, y por qué no alcanzan), refutado (los cuatro métodos, el
modelo global, VISUELLE, el adelanto anual de la pasarela) y sin probar (el adelanto por temporada). Al armarlo se
corrigió una afirmación: el corset de Lyst coincidía con el modelo de septiembre, de 18 atributos; el K-means de hoy no
lo tiene. La prueba por temporada no puede ser mes a mes del lado de la pasarela: Vogue trae temporada y año, no la
fecha del desfile.

## 2026-10-27 · La primera impresión de un diseñador: ocho detalles

Recorrido con Playwright como alguien que entra por primera vez. Se arreglaron los ocho, en orden de impacto:

1. **La clave de Groq ya no aparece en el medio.** En Preguntar es «Activar el chat · 1 minuto», arriba de todo, con
   tres pasos (entrar a console.groq.com con Google, crear la clave, pegarla); con la clave puesta queda en una línea.
   Si preguntás sin clave, se abre sola. En el recorrido, «Pedir lectura en vivo» es un solo botón y los pasos aparecen
   recién al tocarlo.
2. **Las tarjetas de Tendencias, sin jerga.** Dibujo, paleta, nombre, tipo y la pista de la etapa con su fuente; las
   cifras, la mini-serie y «5/60 meses» quedan en la ficha. Que la paleta es de un catálogo de demostración se dice una
   vez, en la nota de abajo de la grilla, en vez de en cada tarjeta.
3. **La bajada de Tendencias dice qué hacer:** «Tocá cualquiera para ver su recorrido y diseñar con él».
4. **Diseñar:** el título más chico, para que «¿Qué prenda?» quede a la vista.
5. **Marcas:** las tres dimensiones nuevas de Lyst, en tres tarjetas (estaban sueltas, renglón por renglón).
6. **Método:** «Cómo leer los colores» decía «negro, crema y blanco». Ahora explica el azul y el verde y rojo de
   gana y pierde presencia.
7. **El modelo:** los grupos del K-means usaban el verde, el naranja y el ámbar de los gráficos, y «Pico» en verde se
   confundía con «Entrar». Ahora tienen tonos propios que no son ni la señal ni el azul (violeta, rosa, pizarra, marrón).
8. **La entrada:** las tres opciones, centradas bajo la pregunta.

Capturas del readme e imágenes de la presentación regeneradas.

## 2026-10-27 · El chat, probado con seis preguntas reales: v4 no alcanzó, v5 sí

Con la clave de Groq del grupo se corrieron seis preguntas reales sobre la app (`codigo/probar_asistente.js`, con un
minuto entre preguntas por el límite del plan gratis). v4 usaba bien los datos pero ignoraba la mitad de las reglas:
no explicaba el corte de 2024, a botinetas y a 2027 contestaba «no tengo datos» y ahí terminaba, decía «48 % de las
búsquedas» de un color que es el 48 % de los looks de pasarela leídos por CLIP, y ordenaba mal lo que más cae.

**v5** (`prompts/prompt_asistente_v5.md`): la respuesta con un orden explícito (qué falta o el corte → lo más cercano
con su número y su fuente → qué sube y qué cae → qué hacer), tres ejemplos con letras en vez de números, la fuente de
cada número por nombre y sin ids, y el calzado sin préstamo entre estilos (se ofrece preguntar por los que sí se miden).
Y en los datos, no en el prompt: una sección «Qué sube y qué cae» ya ordenada (el modelo lee el orden en vez de
ordenar) y la etiqueta de los colores que dice que son looks de pasarela, no búsquedas.

**Resultado** (`datasets/pruebas/asistente_v5_respuestas.md`, sin editar): las seis contestan con un dato real y su
fuente o explican por qué no lo hay y ofrecen una alternativa; ninguna inventa un número. Quedan dos imperfecciones: un
id que se cuela en una respuesta y un «vuelve» con −3 puntos que exagera lo que dice el dato. El modelo no es
determinista: la prueba se puede repetir con el mismo script.

## 2026-10-27 · La pasarela, temporada a temporada: tampoco adelanta

La última afirmación de la hipótesis original que seguía viva. A escala anual la pasarela no adelantaba a la búsqueda,
pero un adelanto de seis a nueve meses cabe adentro de un año y con datos anuales no se podía ver. Se probó por
temporada, con el diseño, las etiquetas y el criterio commiteados antes de tener la búsqueda mensual
(`datasets/pruebas/prueba_temporada_preregistro.md`, commit `613352c`; enmienda 1 con los lotes bajados y antes de
calcular, `751c22d`).

**Cómo.** Vogue Runway (903.000 looks, 2003–2023) agregado por temporada; cada temporada ubicada en el mes de su desfile
por calendario, porque Vogue no trae la fecha. Búsqueda mensual de Google Trends (plan 4: tres lotes nuevos, más cinco
términos que ya estaban). Todo contra el mismo momento del año anterior, para que la estación no parezca un adelanto.
Spearman por atributo a 0, 3, 6, 9, 12, 15 y 18 meses; la mediana entre atributos contra 10.000 barajadas; Bonferroni
por siete rezagos (α ≈ 0,007).

**Resultado: se rechaza.** Entraron 14 atributos (Lunares, afuera por pocos looks; Floral no se exportó). De 3 a 18
meses las medianas van de −0,04 a +0,04, con p entre 0,13 y 0,86, y atributo por atributo no hay patrón. Sólo asoma el
rezago 0 (+0,08, p = 0,026, no pasa la corrección): las capas se mueven juntas. Con esto, la hipótesis queda cerrada:
CICLO lee el presente cruzando capas y distingue lo que sube de lo que no (Reddit); no predice y la pasarela no
adelanta, ni por año ni por temporada. Está en `hipotesis.md`, en Método y en el making of (lámina «Tampoco por
temporada»).

## 2026-11-03 · De Figma al código, dicho como fue

El criterio 4 de la Entrega 3 pide presentar el Figma pasado a código. **La app no se construyó leyendo el Figma**: se
escribió directo en código con Claude Code, y el prototipo de Figma del 05/10 ya era distinto de la app de ese día (sans
serif y pastillas contra la revista en Bodoni). En vez de reconstruir un proceso que no pasó, `entregas/entrega_3/figma_a_codigo.md`
cuenta qué había en Figma, que el MCP de Figma se usó recién el 03/11 y sólo para leer el archivo y sacar capturas, qué se
decidió en el código sin pasar por Figma (estados, celular, carga de CLIP, once casos de error, el oscuro apagado) y ocho
diferencias con la devolución o el dato que provocó cada una. Cinco pares de capturas, Figma a la izquierda y la app a la
derecha, en `entregas/entrega_3/figma_a_codigo/`.

Dos cosas que salieron al escribirlo: CLIP no pesa 8 MB sino 89 (el índice es el de 8), y el registro no dice cómo se armó
el Figma; los nombres de capa (`screen:*`, `go:*`) sugieren un script, y así queda dicho, sin afirmarlo.

## 2026-11-03 · La presentación, en el orden de los criterios

El criterio 5 pide presentar en 15 minutos la app y los puntos 2, 3 y 4. El making of estaba armado alrededor de tres
preguntas (predecir, medir, usar) y no tenía ni el system prompt en pantalla ni lo de Figma. Se mantiene el diseño (a
Felipe le gusta tal como está) y se reordena el contenido en cinco bloques con su tiempo: hipótesis 2, datos 3, IA 3,
Figma al código 3, demo 4. «Making of» sale del título.

**Lo que tiene que verse y no sólo decirse.** El system prompt entero, como texto (el mismo de `prompts/prompt_asistente_v5.md`
y de `AS_INSTR` en la app, verificado línea por línea), con las reglas clave en negrita; qué recibe, con una línea real
de `ciclo_datos.md`; qué devuelve, con una respuesta real sin editar de la prueba del 27/10. Los límites como cobertura,
sesgos y ausencias, cada uno con cómo afecta, y dos ejemplos: el corte en 2024 (el trench) y el calzado.

**Firma.** La presentación la firma sólo Felipe, que presenta solo. El QR y el link quedan en la lámina de la demo.

**En el celular** las láminas con texto y un bloque a la derecha se encimaban, y una ruta larga ensanchaba la página:
ahora cada lámina es una columna que se desliza. Verificado con Playwright, 19 láminas a 1440 y a 393, sin errores.

## 2026-11-03 · Verificación antes de la entrega

Contra la app publicada, con Playwright, en un contexto limpio (sin caché ni localStorage, como incógnito):

- **El QR** (`entregas/entrega_3/ciclo_qr.png`, leído con jsQR) apunta a https://felipeberney-boop.github.io/ciclo/, que
  responde 200. La presentación publicada ya es la nueva. El repositorio es público y el readme tiene arriba la app, la
  presentación, el QR y el repositorio.
- **La demo entera**, a 1400 y a 393 px: entrada (mujer, marca, high fashion) → Tendencias → ficha de Amplio (Pico,
  ■ Esperar) → «Diseñar con este corte» (entra con el baggy fijo, en el tiro) → la ficha (Esperar) → Preguntar →
  Buscar por imagen con el look Denim. Los cinco pasos pasan, sin errores de JavaScript ni scroll horizontal.
- **La carga.** Primer pintado con contenido a 0,7 s en escritorio y 0,25 s en el celular emulado; al abrir hay 3
  pedidos y 266 KB. **CLIP no se baja al abrir**: el índice (8 MB) baja con la primera consulta y el modelo (89 MB) sólo
  con una foto propia. No hubo nada que arreglar. (El pedido decía «los 8 MB de CLIP»: son 89 de modelo más 8 de índice.)
- **El chat sin clave** no llama a Groq: abre «Activar el chat» y dice «Primero activá el chat: son tres pasos…». Con
  una clave inválida, «Groq rechazó la API key…»; sin conexión, «No hubo conexión con api.groq.com…». No se probó una
  respuesta real: no había clave en esta máquina.

El guion de la demo pasa a 4 minutos y cinco pasos, con el salto de Tendencias a Diseñar y el mensaje real sin clave.

## 2026-11-03 · El criterio 4, en un Figma de tres etapas, y la referencia de Iván

**La atribución, corregida.** La entrada «Como si Apple vendiera ropa» (27/10) decía que Felipe había elegido el sistema
de Apple. No fue así: Iván Fardjoume vio la interfaz «muy IA» y pasó como referencia https://www.shadcn.io/blocks?page=2,
el sitio donde está el DESIGN.md de Apple (https://www.shadcn.io/design/apple). La referencia es de la cátedra; la
adaptación (qué se tomó, qué no y cómo quedó en el código) es nuestra. Se corrigió la entrada con una nota fechada, y
también historial, readme, la nota del CSS y CLAUDE.md. La devolución del 13/10 («un mar de datos») fue de Cristian
Reynaga. Las capturas de las dos páginas de la referencia quedaron en `diseno/referencias/`, como fuente. Coinciden
valor por valor con la capa: #f5f5f7, #0066cc, #0071e3, #272729, #7a7a7a, #e0e0e0, #f0f0f0, 18 px, 17 px, Inter de
respaldo.

**El archivo de Figma.** «CICLO · Del diseño al código» (https://www.figma.com/design/4lvJEf2ZjBX87sXEySXqa7), una página
por etapa. La 1 es el diseño original, con capturas del prototipo de la Entrega 2, láminas y propuestas, cada una con su
fecha. La 2 tiene la devolución, la referencia capturada, las tres variantes que no convencieron y lo que se tomó y lo
que no. La 3 es el sistema implementado, generado desde `app/index.html` con el MCP de Figma: 16 colores y 3 radios como
variables, 24 estilos de texto, los componentes y Tendencias, Diseñar y Preguntar a 1400 y 393 armadas con instancias.

**Tres cosas que no salieron como se pidieron, y por qué.**
- El «salmón de interpretado» no existe desde el 20/10: la variable lleva el valor real, gris, con esa nota.
- El texto va en Inter y no en SF Pro, porque SF Pro es local y no se ve en otras computadoras; es también el respaldo
  de la app.
- Las tarjetas de estampas y materiales llevan el color de la tela en vez de su dibujo; la de rayas sí está dibujada.

**Sobre el MCP de Figma.** Las sobrescrituras de tamaño y posición dentro de una instancia se ignoran sin error. Por
eso la etapa de la tarjeta de Tendencias es una propiedad de variante (5 etapas × 2 dibujos), y la barra de la fila
oscura es una variante por valor, que escala con el ancho de la fila.

**La presentación.** El bloque de Figma pasa a ser el recorrido de las tres etapas, con el link al archivo, la
referencia y los pares. Los límites quedan en una sola lámina corta con sus dos ejemplos (el corte en 2024 y el
calzado), y en la hipótesis va primero lo que se sostiene.

## 2026-11-03 · Netlify, otra vez

La cátedra acepta Netlify o Vercel. Netlify, pausado desde octubre por falta de créditos, volvió a aceptar deploys en
noviembre, así que no hizo falta pasar a Vercel. `netlify.toml` deja de redirigir a GitHub Pages: publica la carpeta
`app/` tal cual. https://ciclo-udesa.netlify.app sirve el mismo HTML que GitHub Pages (más un comentario y un script que
Netlify agrega). GitHub Pages sigue siendo la URL oficial, la del QR. El deploy de Netlify es a mano:
`npx netlify-cli deploy --prod --dir app`.

## 2026-11-03 · La hipótesis, contada por lo que funciona, y sólo lo que pide la consigna

**La hipótesis ajustada, en positivo.** «Cruzando lo que propone la pasarela con lo que busca la gente, CICLO ubica cada
atributo de moda en su etapa del ciclo y distingue lo que está subiendo de lo que no. Esa lectura coincide con fuentes
que el modelo nunca vio.» La lámina pone adelante lo comprobado: Reddit (p = 0,0013), Lyst, Amazon, CLIP (AUC 0,90) y
116 de 133 opciones de Diseñar con serie. Lo que cambió se dice en una línea: de «tendencia» a atributo, y de anticipar
a leer el presente. Lo refutado sigue completo en `hipotesis.md` y en las notas, por si lo preguntan. Lo mismo en
`hipotesis.md` y el readme.

**Fuera lo que no pide la consigna.** Salen «Lo que sube, sube afuera» (la prueba de Reddit queda dentro de la lámina
de la hipótesis), «Tres modelos» (pasa a las notas del system prompt), «Lo que Figma no pregunta» (queda una línea en
«Del diseño al código» y el detalle en `figma_a_codigo.md`) y la lámina de cierre (el repositorio y el QR ya están en la
demo). Quedan 14 láminas. Abril vuelve a la firma: sigue en el grupo.

## 2026-11-03 · La entrada, sólo con lo que se clickea, y el recorrido en el readme

**Devolución de la presentación.** El profesor dijo que las primeras pantallas tenían demasiado texto y confundían.
Regla para las tres preguntas: cada tarjeta muestra sólo lo que hay que clickear. Salen las bajadas de cada pregunta,
las explicaciones de cada tarjeta («en relación de dependencia…», «freelance, por encargo…», «Womenswear»…), los
ejemplos de marcas, la ficha de lead time, ventana, error y señales de cada categoría, y el párrafo de los 1,28
millones de looks. Las etiquetas quedan en cuatro palabras o menos («High fashion / couture» pasa a «High fashion»,
«Emergente / de autor» a «De autor», «Streetwear / fast fashion» a «Streetwear»).

**No se borra: se mueve.** Todo eso está ahora en Método, en «La entrada: qué cambia cada respuesta», con las dos
tablas de categorías (para una marca y por tu cuenta) calculadas de `PERFIL` y `consejo()`, las mismas fuentes que
usaba el gate.

**El readme.** El recorrido completo, una captura por paso: las tres preguntas (con las dos ramas de la categoría),
dónde cae, Tendencias, la ficha, «Diseñar con…», Diseñar con el atributo fijo y Preguntar; el gate y Diseñar también a
393 px. Las saca `codigo/capturar_recorrido.js` con clicks de verdad, sin perfil guardado. Arriba de todo, la app, la
presentación y el QR (criterio 5).

**Después, dos arreglos que salieron del recorrido.** Tendencias dice debajo del título con qué perfil está leyendo
(«Tu perfil: Mujer · Para una marca · Fast fashion · Cambiar»): antes el perfil recién se veía en la ficha. Y Preguntar
leía como vacío un diseño que llega desde una ficha («Diseñar con esta estampa · Rayas»), porque todavía no tiene
prenda; ahora toma el atributo fijo como diseño y le dice al modelo que falta la prenda.

**Las capturas de la presentación, al día.** El lado «App» de los pares Figma | App (entrada, Tendencias, ficha,
celular), la portada (`tendencias`) y la ficha con su procedencia se rehicieron con la app de hoy: la entrada ya sin
bajadas y Tendencias con el perfil. El lado Figma y las referencias de antes (revista, Apple, la tarjeta en Figma) no se
tocan, porque cuentan la historia. Las saca `codigo/capturar_presentacion.js` y las arma
`codigo/armar_capturas_presentacion.py`.

## 2026-11-03 · La presentación, una lámina por criterio, y la demo primero

**Devolución de Cristian en la presentación.** Mostrar primero el flujo de la app, y láminas más simples: confundían.

**Qué queda.** Seis láminas, una por criterio de la rúbrica: portada (con el QR), la hipótesis (1), los datos (2), la IA
(3), del diseño al código (4) y el cierre con la app, el repositorio y el Figma (5). La demo en vivo, de siete minutos,
va entre la portada y la hipótesis, y es la prueba del criterio 1: una diseñadora toma una decisión que antes no podía
tomar bien. Regla: una idea por lámina, hasta 25 palabras de cuerpo y tres números, sin achicar la tipografía; la de la
IA es la excepción, porque el system prompt tiene que leerse.

**La evidencia de la hipótesis.** El K-means pone los jeans ajustados en «saturada» y los amplios en «pico» sólo con
pasarela y búsqueda; en reseñas de Amazon 2019–2022 los ajustados caen 39 % y los amplios suben 79 % (+95 % en Google
Shopping). Son los mismos números de `app/llm/ciclo_datos.md`.

**La IA ya no está repartida en tres láminas.** Una sola muestra la regla del system prompt, una línea real de lo que
recibe y el JSON que devuelve, con la regla grande: el modelo nunca ve una fila de datos.

**Todo lo demás pasa a Respaldo**, después del cierre: Reddit, la decisión, los cuatro métodos de predicción, VISUELLE,
2025 y 2026, el calzado, el K-means, las fuentes, la procedencia, el prompt entero, lo que recibe, una respuesta real, la
referencia, las diferencias con el Figma, lo que Figma no pregunta y cómo se hizo. La versión de catorce láminas quedó en
`diseno/prototipos/versiones_de_la_presentacion/presentacion_2026-11-03_cba39cc_catorce_laminas.html`.

**El guion.** `presentacion_guion.md` pasa a ser `guion_demo.md`: el reparto (1 + 7 + 5 + 2 minutos), qué decir en cada
paso de la demo, la pregunta exacta (¿Qué color va con un jean baggy?, probada el 27/10 con el mismo diseño), el plan B y
dónde cortar. `codigo/probar_demo.js` hace los siete pasos con clicks de verdad; el 03/11 pasaron los siete, con la
llamada a Groq cortada a propósito para probar el plan B.

## 2026-11-03 · La presentación termina en el Cierre

La sección «Respaldo» no se usaba: sale entera, con su navegación, su CSS, los visuales que sólo dibujaba ella y las
20 capturas que ya no muestra ninguna lámina (siguen en el historial de git). Quedan seis láminas exactas: Portada, La
hipótesis, Los datos, La IA, Del diseño al código y Cierre; el contador termina en 06 / 06 y la última flecha se queda
en el Cierre. `codigo/capturar_presentacion.js` saca ahora sólo la captura de Tendencias, la única de la app que usa.

Antes de borrar se revisó que cada dato de esas láminas siguiera en el proyecto: en Método (Reddit, los cuatro métodos,
2025 y 2026, el calzado, el K-means, las fuentes), en este registro (VISUELLE, el conteo 74 / 42 / 17 de las opciones de
Diseñar, los valores de la referencia), en `figma_a_codigo.md` (las diferencias con el Figma, lo que se decidió en el
código), en `prompts/` y `datasets/pruebas/` (el prompt y una respuesta real) y en `preguntas_probables.md` (los tokens
por pregunta). Lo único que estaba sólo en las láminas era el tamaño del documento que lee el modelo, y queda acá:
`app/llm/ciclo_datos.md` pesa 62 KB (62.382 bytes), pero no viaja entero: por pregunta van lo general y las fichas que
nombra la conversación, entre 3.600 y 4.600 tokens. El gráfico de commits por día del making of salía de `git log`.

## 2026-11-04 · La entrada pregunta por la decisión, no por el vínculo

**Devolución de la Entrega 3 (Cristian).** «Trabajo para una marca / soy independiente» puede no representar los
objetivos reales del usuario: hay que pensar si son las mejores palabras para la ramificación.

**Lo que miramos antes de elegir.** En la app, el vínculo cambia una sola cosa: donde la regla dice Esperar, «por mi
cuenta» dice Explorar, porque no compromete stock (`consejo()`). La categoría cambia dos cosas que el lead time no cubre:
la ventana (cuánto tiene que seguir actual la prenda: 1, 2, 3 o 5 años) y el posicionamiento (en pico, fast fashion entra
y la marca de autor sale, aunque tenga un lead time más corto que high fashion). El error medido depende de la ventana, no
del lead time: todos los lead times caen en menos de un año y el error se mide año a año.

**Tres variantes, y la que elegí.**
1. *El alcance* · «¿Qué estás por decidir?» → Una colección · Una prenda · Si algo sigue vigente. Descartada: colección
   o prenda no mueve ningún número; habría que inventar ventanas que chocan con la categoría.
2. *El compromiso* · «¿Qué estás por decidir?» → Qué diseñar · Qué producir · Si algo ya pasó, y «¿Para qué tipo de
   marca?» con las cuatro categorías para todos. **Elegida.** Explorar pasa a colgar de «Qué diseñar» (un diseñador en
   relación de dependencia que busca ideas también explora); «Si algo ya pasó» mira hacia atrás, con los mismos datos
   ordenados por lo que ya pasó; la categoría queda en una sola pregunta en vez de dos ramas. `CONSEJO`, `PERFIL` y el
   error no cambian.
3. *El plazo* · «¿Para cuándo lo necesitás en tienda?» y «¿Cuánto tiene que durar?». Descartada: da la ventana directo,
   pero pierde el posicionamiento y obliga a reescribir `CONSEJO`.

La propuesta de las tres variantes y la recomendación fueron de Claude; la elección es mía, con un cambio de palabras
(«Si algo sigue vigente» pasa a «Si algo ya pasó»).

**Primero en papel.** Antes de tocar el código, las pantallas del flujo nuevo, una por hoja A4, para corregir en clase:
página «4 · En papel · Entrega 4» del Figma de tres etapas y
`entregas/entrega_4/disenos_en_papel/ciclo_disenos_en_papel_entrega_4.pdf`. Trece hojas: el mapa del recorrido, las
tres preguntas, Tendencias para «Qué producir», «¿Sigue vigente?» para «Si algo ya pasó», la ficha, un paso de Diseñar
con Explorar, Tu diseño, El ciclo, Buscar por imagen, Preguntar y una hoja nueva, «Los datos», que responde al «qué
datos, para qué y cómo conviven»: cuatro fuentes, la clave atributo × año, el K-means y lo que sale (etapa, señal, cono).
Cada hoja dice de dónde viene y adónde va.

**Ya con cinco estilos de texto.** El Figma tenía 24 estilos; las hojas usan sólo cinco, nuevos: Título (56), Subtítulo
(28) y Dato (40), en Semi Bold, y Cuerpo (20) y Etiqueta (15), en Regular. Un peso por tamaño. Es la propuesta para la
auditoría tipográfica de la app, que viene después. El contenido es real: los números salen de `REC`, `PERFIL`,
`CONSEJO` y de las capturas de la app. Preguntar no muestra una respuesta inventada: tiene líneas grises donde va.

**Ya en la app, el mismo día.** Las tres preguntas están en `app/index.html` (`DECISION`, `GATE_CAT`, `decision` en vez de
`vinculo`). Qué diseñar entra a Diseñar y convierte Esperar en Explorar; Qué producir entra a Tendencias; Si algo ya pasó
entra a Tendencias con el título «¿Sigue vigente?» y las tarjetas en dos grupos, «Ya pasó» (las que dan Salir) y
«Todavía vigente». Las tarjetas de Tendencias muestran ahora su señal, que antes sólo estaba en la ficha. Los links y
los perfiles guardados de antes siguen andando: `v=propia` se lee como Qué diseñar y `v=marca` como Qué producir. Los
dos prompts que nombraban el vínculo pasan a versiones nuevas (`prompt_lectura_recomendacion_v5.md`,
`prompt_asistente_v6.md`); sólo cambia la línea de quién pregunta, y no se probaron en vivo porque no había una clave a
mano. Método explica las tres preguntas con dos tablas: para producir o revisar, y para diseñar.

## 2026-11-04 · Qué datos, para qué y cómo conviven, en un esquema

**Devolución (Cristian, «fundamental»).** Tiene que quedar claro qué datos usamos, para qué y cómo conviven en el modelo.
Estaba repartido entre Método, la ficha, el readme y este registro.

**Decisión.** Método abre con un esquema de tres columnas, el mismo de la hoja 12 del papel: cuatro fuentes y qué aporta
cada una; la clave con la que se cruzan (atributo × año) y el K-means; lo que sale (la etapa, la señal y el cono). Las
fuentes que no entran al modelo (Reddit, la venta y Lyst) van con borde gris en vez de relleno, para que se vea de un
vistazo qué alimenta al K-means y qué sólo valida. Sin color nuevo: el color sigue siendo sólo la señal. En el celular,
las columnas se apilan y las flechas apuntan hacia abajo.

## 2026-11-04 · Cinco estilos de texto

**Devolución (Cristian).** Las pantallas tienen múltiples estilos y tamaños tipográficos, y eso confunde.

**Lo medido.** Con Playwright, el tamaño y el peso calculados de cada texto visible de las once vistas, con los
desplegables abiertos: **31 tamaños distintos** (de 8,5 a 64 px), 49 combinaciones de tamaño y peso, cuatro pesos (400,
500, 600 y 700) y 13 combinaciones más en los gráficos. El Figma del sistema tenía 24 estilos de texto.

**Lo que queda.** Cinco estilos, un peso por tamaño:

| Estilo | Tamaño | Peso | Qué va |
|---|---|---|---|
| Título | 48 (34 en el celular) | 600 | Uno por pantalla: la pregunta o el nombre de la vista |
| Subtítulo | 24 | 600 | Nombre de tarjeta, de bloque, de atributo |
| Dato | 34 | 600 | Números y la palabra de la señal cuando va grande |
| Cuerpo | 17 | 400 | Lo que se lee para decidir, las opciones, los botones |
| Etiqueta | 13 | 400 | Rótulos, procedencia, menú, tablas, ejes de los gráficos |

En el papel (página 4 del Figma) van un 15 % más grandes para que se lean impresos: 56, 28, 40, 20 y 15.

**Cómo se hizo.** Una quinta capa de CSS, la última, que pisa a las otras cuatro. Sus selectores no salen de leer el
CSS sino de medir la app: cada texto se asignó a un estilo por su tamaño y su rol (lo de 44 o más que es h1 o la pregunta
de Diseñar es Título; los números y la señal grande son Dato; lo de 16,5 o más en Semi Bold es Subtítulo; lo de 15,5 o
más, Cuerpo; el resto, Etiqueta). El `<b>` dentro de un párrafo hereda el peso del párrafo: un énfasis en negrita era
una combinación más. Los gráficos son SVG que se escalan con su `viewBox`, así que un rótulo de 9,5 se veía de 8 o de
16 según el ancho; `etiquetasSvg()` lo deja en 13 px de pantalla, recalculado cuando cambia la vista o el ancho.

**Medido después.** 5 estilos en el texto y 1 en los gráficos, en escritorio y en el celular. La única excepción es el
logo CICLO (19, Semi Bold), que es una marca y no un estilo de texto.

**Lo que esto no arregla.** El tamaño ya no compite, pero el texto sigue siendo mucho: eso es la curaduría, aparte.

## 2026-11-04 · Curar el texto: lo que decide, lo que aclara y lo que sobra

**Devolución (Cristian).** Muchas capas, algunas útiles y otras sólo aclaraciones de uso, que no parecen conectadas;
parece que no hay filtro sobre lo que da la IA y hay que leer muchas cosas que no aportan valor por igual.

**Cómo.** Cada bloque de texto de cada pantalla, en uno de tres grupos: (a) lo que se necesita para decidir, se queda;
(b) aclaración de uso, pasa a un «?» que se abre si lo tocan o a Método; (c) nada, se borra. El «?» es un solo
componente (`details.qm`), un círculo gris que se vuelve azul al tocarlo, porque el azul es lo que se toca.

**Lo que se fue (c).** El rótulo «0N · Vista» arriba de cada título, que repetía el menú. En Tendencias, la bajada
«Lo que está ganando y perdiendo terreno afuera… Tocá cualquiera…» y el «12 de 12 atributos». En la ficha, «Recomendación
· tu marca · fast fashion» (repetía el perfil) y los cuatro recuadros Color / Proporción / Material / Precio, que casi
siempre decían «— · no aplica». En Diseñar, el título «Diseñá con lo que se mueve afuera» con su bajada (la pregunta del
paso es el título) y la descripción de cada prenda («De la cintura para abajo, con dos piernas»): el dibujo ya lo dice.
En El ciclo, «Para vos · … · recomendación · interpretación». En Buscar por imagen, «Todavía no hay imagen…» y «jpg · png
· webp…». En Preguntar, el globo vacío «Armá algo en Diseñar o subí una foto…», que repetía la tarjeta y además
llevaba la marca de «interpretado · LLM» sin ser del modelo.

**Lo que pasó al «?» (b).** Cómo leer las tarjetas de Tendencias y qué mide «gana y pierde terreno»; en la ficha, el
porqué largo de la señal, los datos del catálogo, la lectura del equipo y los pies de los gráficos; las aclaraciones
de cada paso de Diseñar («El jean no es una prenda…»); qué es un pico en El ciclo y el porqué de su señal; cómo funciona
CLIP y cómo se validó (el «acierta en el top 3 el 86 %» que se repetía debajo de cada atributo va una sola vez); cómo
lee los datos Preguntar.

**Lo que se queda y cambió (a).** La señal se ve con una sola línea de por qué (`señal()` devuelve ahora también
`corto`: la frase de la regla, o «Gana presencia afuera: +12 puntos…»), y el resto va al «?». La procedencia en las
tarjetas pasa a «● K-means» o «◇ estimada». Buscar por imagen se llama igual que en el menú (antes, «Mandá una
prenda»). «sin validar» se sigue diciendo donde corresponde: es (a), no se esconde.

**Lo que no se tocó todavía.** Las pantallas de «Más» (El modelo, Marcas, Retornos y Método) sólo perdieron el rótulo de
arriba. Para ellas quedan propuestas que no son de texto sino de estructura, y las decide Felipe: El modelo entero a
Método, Retornos como un filtro de El ciclo, y Marcas fuera del menú porque no entra al modelo.

## 2026-11-04 · El repositorio, al día

La devolución pidió el repositorio completo y sincronizado. El readme abre con dos líneas de qué es y para quién, y el
recorrido paso a paso se rehízo con la entrada nueva (`entregas/entrega_4/recorrido/`, `codigo/capturar_recorrido.js`;
el de la Entrega 3 queda como estaba). Se borró `netlify/functions/`: desde el 25/10 la app llama a Groq desde el
navegador y esa función no la usaba nada; está en el historial de git. En historial.md, «Lo que falta» y «Dónde ver cada
versión» llegan a la Entrega 4. `prompts/readme.md` tenía la tabla parada en el asistente v3 y decía que IA-5 usaba una
clave en Netlify; ahora lista hasta v6 y dice cómo es. `codigo/diseno_catalogo.json` se queda: lo leen
`armar_diseno.py` y `calcular_textos_diseno.mjs`. La entrada ya no dice «Lo podés cambiar después».

## 2026-11-04 · El racional, en borrador

`entregas/entrega_4/racional.md` tiene los ocho ítems de la consigna, reorganizados para alguien que no cursó: no
repite decisiones.md, lo ordena por pregunta (qué problema, qué hipótesis, qué datos, qué modelo, qué usuario, qué
diseño, qué recorte, qué proceso). El ítem 1 trae ejemplos reales de cómo decide hoy la industria, buscados el 04/11:
los briefs de compra de WGSN, el tablero de Heuritech (Dior y el bolso Miss Dior), el de Tagwalk, los foros de
Première Vision (de 18 a 24 meses antes) y el circuito tienda-diseño de Zara (Harvard Business Review, 2004). Lo
que es promesa del vendedor se dice. Lo que no se pudo verificar en la fuente primaria no entra: el número de
2.500 a 5.000 millones de prendas sobrantes en 2023, atribuido al *State of Fashion 2025*, aparece en artículos de
segunda mano pero no en el texto que pudimos abrir.

Lo que el repositorio no sostiene solo va marcado **[a confirmar]**. El más importante: los bocetos «anteriores a
cualquier interacción con la IA». `prototipo_felipe_1` es del 13/10, parte de una captura de la app (que ya estaba
escrita con Claude Code) y no puede presentarse como previo. Lo humano más temprano con fecha es la Entrega 1 (25/08),
sin pantallas. Revisados también el prototipo navegable y las láminas de la Entrega 2 en Figma: no hay bocetos a mano
(los frames del prototipo se llaman `screen:*`, que sugiere un script). Tampoco hay entrevistas con quien diseña para
una marca, que es lo que mejor cerraría el ítem 1.

## 2026-11-04 · La pirueta: «Adiviná vos»

**Qué es.** Una pantalla (en «Más», y desde «El cono» de Método, con «Probalo vos →») donde la persona ve una curva real
de búsqueda hasta 2019 y dibuja con el dedo cómo sigue hasta 2024. Después se revelan la curva verdadera, lo que dice
el cono de CICLO y lo que da repetir el último valor, con el error de cada uno. Tres rondas al azar entre las 65 series,
y al final el resultado de todas. El hallazgo más difícil de contar —que estas series no se dejan predecir— se entiende
jugando, sin leer.

**Lo que se verificó antes de construirla.** Que lo que promete es cierto: con el corte en 2019, en las 65 series
(`GREL`, el peso de cada término frente a las otras búsquedas de moda), repetir el último valor queda más cerca de lo
que pasó que el cono 45 veces, y el cono 18 (dos empates); error medio de 14,3 puntos contra 16,4. Con el corte en
2017 y en 2018 da lo mismo (39 a 25, 41 a 21). El cono jugó con ventaja, porque su mediana se calculó con estas mismas
series, y la pantalla lo dice.

**Por qué esta y no «¿De qué año es tu diseño?».** La otra idea (CLIP ubica una prenda en la línea de tiempo de la
pasarela) era una variante de Buscar por imagen y, antes de mostrarla, habría que probar que CLIP distingue años en looks
que no vio; si no los distingue, la pieza mostraría una precisión que no tiene. «Adiviná vos» es honesta por
construcción: muestra el límite del modelo, no una capacidad.

**La nota que pide la consigna: qué IA, para qué y dónde frenamos.**
- *Qué capacidad usamos.* Ninguna generativa adentro del juego, y es a propósito. El modelo que compite es el cono de
  CICLO: estadística, la mediana de lo que pasó en la historia. La IA estuvo en construirla: Felipe propuso las dos ideas;
  Claude recomendó la primera, verificó con los datos que la promesa era cierta antes de escribir una línea, y escribió
  el código.
- *Dónde frenamos.* Se pensó en sumar al LLM como cuarto jugador y se descartó: para adivinar tendría que recibir la
  serie año por año, y la regla de CICLO es que el modelo de lenguaje nunca ve una fila de datos. Romperla para un juego
  contradiría lo que el juego enseña. Tampoco se eligieron las rondas a mano: salen al azar, aunque en alguna gane el
  cono (pasa una de cada tres veces y se muestra igual).
- *La decisión.* Las dos ideas y la elección son de Felipe; la recomendación de no sumar al LLM es de Claude, por la
  regla del proyecto.

## 2026-11-04 · «Más» se achica: cada pantalla, donde se usa

**Quién decidió.** La propuesta es de Claude (en el borrador del racional y en la lista de pendientes). Felipe la delegó:
«punto 3 hace lo que te parezca».

**Qué cambió.** El menú «Más» tenía cinco pantallas de igual peso, y tres eran detalle de otra. Ahora tiene dos:
Adiviná vos y Método. Las otras tres no se borran: se abren desde la pantalla de la que dependen.
- **El modelo** (el K-means) se abre desde Método, en el esquema de datos («Ver el modelo →», en la tarjeta del K-means).
- **Marcas** (Lyst) se abre desde Método, en la fuente «Venta y marcas» («Ver las marcas →»). Es contexto, no entra al
  modelo, y el menú la ponía a la altura de Tendencias.
- **Retornos** se abre desde El ciclo, debajo del título («Qué volvió y cada cuánto →»), y mientras está abierta el menú
  marca El ciclo.

**Por qué así y no fundirlas.** Convertir Retornos en un filtro de El ciclo, como decía la propuesta, obligaba a
reescribir las dos vistas a dos semanas de la entrega. Un link desde donde se usa logra lo mismo para quien navega (el
menú deja de ofrecer cinco cosas iguales) sin tocar los cálculos. Los links de antes (`#etapas`, `#marcas`,
`#retornos`) siguen abriendo cada vista.

**Cómo se probó.** Playwright a 1400 y 393 px: «Más» lista dos pantallas, cada link nuevo abre su vista, el menú marca
la de origen y los links directos andan. Sin errores de consola. Versión anterior en
`diseno/prototipos/versiones_de_la_app/app_2026-11-04_1f33b4d_antes_de_ordenar_mas.html`.

## 2026-11-04 · El racional: quién decidió qué, con las palabras de Felipe

**De dónde sale la tabla de autoría.** Felipe pidió buscarlo en las conversaciones: «vos tenes nuestro chat de todo en
claude sabes perfectamente que decidi yo y que vos». Se leyeron los 244 mensajes suyos en Claude Code, del 13/10 al
04/11, y las respuestas de Claude. Cada fila cita sus palabras textuales, con los errores de tipeo, y se verificaron una
por una contra los mensajes. Antes del 13/10 (el chat de Claude y la otra copia del repositorio) no hay registro en el
repo, y el racional lo dice.

**Lo que corrigió la lectura.** El borrador recomendaba sumar dos o tres entrevistas, pero el 27/10 Felipe las había
descartado («no me gusta esto de las entrevistas es un quilombo») y la prueba con Reddit las reemplazó. Ahora el
racional dice que no hay entrevistas y por qué. Dos filas del borrador estaban mal atribuidas: el calzado no fue «la IA
propuso medirlo como la ropa» (Felipe fue y vino, y está citado), y la portada no la sacó una propuesta de la IA (salió
de su consigna del 26/10).

**Los bocetos previos.** Según Felipe, son las primeras entregas en Figma. Se exportaron cinco láminas de la Entrega 1
(25/08) y tres pantallas del prototipo de la Entrega 2 (05/10) a `entregas/entrega_4/bocetos_previos/`. El racional
aclara lo que son: la Entrega 1 son láminas de ideas, no pantallas, y el prototipo de la Entrega 2 ya convivía con la IA
(el sitio de esa entrega era un artifact de Claude). Los wireframes esquemáticos del 05/10 no quedaron en el Figma.

**Los prompts v5 y v6.** Siguen sin probar en vivo: no hay una clave de Groq a mano y no se pide. Cambian una sola
línea (quién pregunta) respecto de las versiones probadas, así que el riesgo es bajo, y queda en la lista de lo que falta.

## 2026-11-04 · El papel, al día con la app

Cristian pidió los diseños en papel «con todo el flujo actualizado». Después de ordenar «Más» y de sumar la pirueta, el
papel ya no coincidía con la app, así que se actualizó en Figma (página «4 · En papel · Entrega 4») y se rehízo el PDF:
- **Hoja 13 nueva, Adiviná vos.** La ronda ya revelada, con la serie real de la remera (`GREL`, 2010–2024) y el cono de
  la app (el valor de 2019 más la mediana de `CONO`). El trazo de «vos» es un ejemplo, y se nota: sube cuando la serie
  baja. Los errores son los que da la app con esos números: el cono ±7 y repetir 2019 ±6, el más cerca.
- **Hoja 09:** «Qué volvió y cada cuánto →» debajo del título, que lleva a Retornos.
- **Hoja 12:** «Ver el modelo →», «Ver las marcas →» y «Probalo vos →», como en la app.
- **Hoja 00:** la caja 13 con borde punteado (se llega desde la barra).

Se exportaron de nuevo sólo las cuatro hojas que cambiaron (00, 09, 12 y 13), al 200 % y a 288 dpi como las demás.

## 2026-11-04 · El racional, también en PDF

`codigo/exportar_racional_pdf.js` arma `entregas/entrega_4/racional.pdf` (11 páginas A4) a partir de `racional.md`, con
la tipografía y los tonos de la app, para entregarlo o imprimirlo. El Markdown es la fuente: el PDF se rehace con el
script después de cada cambio, y el script falla si alguna imagen no carga. Al revisarlo se cambió una imagen de los
bocetos: la lámina «Perfil de usuario» de la Entrega 1 trae una ilustración que parece hecha con IA de imágenes y no
puede mostrarse como previa a la IA. En su lugar va la lámina de la pregunta (25/08), que ya nombra las cinco etapas.

## 2026-11-04 · La entrada por el objetivo, probada y descartada: vuelve el vínculo

**Qué se probó.** Cristian pidió, en la devolución de la Entrega 3, «piensen si esas son las mejores palabras para armar
la ramificación». Se probó como alternativa una entrada por el objetivo: «¿Qué estás por decidir?», con Qué diseñar,
Qué producir y Si algo ya pasó (la variante «el compromiso», entrada de arriba del mismo día). Se construyó entera: la
app, las hojas en papel y el recorrido del readme.

**Por qué se descartó.** Felipe, al usarla: «no funciona. Es confusa y no se entiende qué elegir». Obliga a la persona a
traducir su situación a una categoría abstracta antes de haber visto nada de la app, y eso la frena en la primera
pantalla.

**Por qué se vuelve al vínculo laboral.** Es una pregunta que un diseñador contesta sin pensar. Y lo que de verdad
cambia la lectura se deduce mejor de ahí que de una pregunta por el objetivo: cuánto cuesta equivocarse sale del vínculo
(por tu cuenta no comprometés producción ni stock, así que donde a una marca le conviene Esperar, a vos te conviene
Explorar), y cuánto falta hasta que la prenda se produce sale de la categoría, que se queda. Lo que la devolución
criticaba no era la pregunta: era el texto de más dentro de los cuadrados, que ya se había sacado el 03/11.

**Cómo quedó.** Vuelven las tres preguntas de antes, tal cual: ¿para quién diseñás?, ¿trabajás para una marca o por tu
cuenta?, la categoría. Se revirtió el cambio de la entrada (`d77109a`) y se conservó todo lo que vino después: los cinco
estilos, la curaduría del texto, el esquema de datos, Adiviná vos y la señal en cada tarjeta de Tendencias. Los links
del 04/11 con `d` siguen andando (`d=disenar` se lee como «por tu cuenta», que era lo que activaba Explorar). La app
vuelve a usar los prompts probados (`prompt_lectura_recomendacion_v4.md`, `prompt_asistente_v5.md`); los v5 y v6 de la
lectura y del chat quedan como descartados, sin borrar. Versión anterior en
`diseno/prototipos/versiones_de_la_app/app_2026-11-04_346ab3c_con_la_entrada_por_la_decision.html`.

## 2026-11-04 · La app no es una entrega: fuera la firma de la materia

CICLO se va a publicar, y quien entre tiene que ver un producto, no un trabajo práctico. Sale de la app todo lo que
nombraba la materia, la facultad, los docentes o una entrega: el bloque del gate («Sistemas generativos e IA para
Diseño · K534/K576 · UdeSA · 2026 · …»), el mismo bloque en el pie de Método y de «Más», el «como pide la consigna» de
El modelo (ahora dice la razón real: los 17 atributos son los que tienen serie en las dos capas a la vez, y la etapa
sale de cruzarlas), la primera línea del archivo de datos del chat («CICLO es una app de la materia…», que el modelo
podía repetir) y seis comentarios del código que nombraban la cátedra o una entrega. El pie queda con lo que le sirve a
quien la usa: qué es CICLO en una línea, la fecha de la última lectura de datos y el link al repositorio, abierto. La
materia, los docentes y los integrantes siguen en el readme y en el racional. Lo que no cambia es el rigor: fuentes,
medido contra interpretado, límites y pruebas preregistradas se quedan como están.

**Un error que salió al revisar.** El cambio de «Más» de hoy usaba `data-ir` para los links entre vistas, y ese atributo
ya lo usaban los chips de la barra de Diseñar y de Preguntar para volver a un paso: tocarlos dejaba la pantalla vacía.
Los links entre vistas pasan a `data-vista`.

## 2026-11-04 · Un producto, no una entrega: lo que sólo tenía sentido en la cursada

Felipe delegó la lista entera («hace todo lo que te parezca hacer en la lista»). El criterio: quien entra tiene que ver un
producto. El rigor se queda (fuentes, medido contra interpretado, límites, pruebas preregistradas); se va lo que existía
para mostrar el trabajo.

- **El catálogo sintético sale de la pantalla.** Tendencias armaba la mitad de sus etapas y todas sus paletas sobre el
  Zara 2018–22, que es sintético («muestra el método, no una conclusión»). Ahora Tendencias muestra sólo atributos con dato
  medido (8 de 12: los otros 4 no tenían etapa ni serie), la etapa sólo si viene del K-means, y sin paleta. En la ficha
  salen la paleta, «Del catálogo (sintético)», la «Lectura del equipo» (que leía esa paleta) y el gráfico «Recorrido en el
  tiempo 2018–2022», que además decía «Dato medido, no estimado» sobre datos sintéticos: estaba mal rotulado. «Sus
  colores, para diseñar» también salía de esa paleta y se va. En Método salen las dos filas de «demostración» y la de la
  etapa estimada.
- **El modelo:** arriba, lo que sirve para decidir (los grupos leídos como etapas, la validación con Shopping, Amazon y
  Lyst). El laboratorio del K-means (los datos, el paso a paso, el selector de k, el codo, la silhouette, «agregá una
  tendencia») queda plegado al final, en «Cómo se calcula». Sale el bloque «Rol de la IA · El prompt que usamos», que
  mostraba un prompt viejo, y la nota sobre el README del archivo de Lyst.
- **Marcas:** sin «le pasó lo mismo que a nosotros» ni «el argumento más fuerte que tenemos para defender»; ahora dice
  qué le sirve eso a quien lee un ranking. Sale «Cómo se construye esta capa», que era planificación del equipo («12 a 15
  horas… repartibles entre los tres»).
- **Textos:** «Cuatro cosas que hay que decir antes de mostrar esto» pasa a «Los límites de estos datos»; «sirve para
  presentar el método» a «es orientativo»; sin «IA-6» (la numeración de la Entrega 2); sin nombres de archivo en
  pantalla (`ciclo_datos.md` pasa a «un resumen de métricas ya calculadas», con su link).
- **Método:** salen las filas de estado interno (el grupo en liquidación sin fuente, Pinterest y TikTok «con una cuenta
  del grupo», los datasets de Kaggle «para la próxima etapa») y las frases de historia del proyecto («16 de septiembre y
  49 de los planes de octubre», «el encaje pasó de estampa a material», «intentamos sumar…»). Las rutas del repositorio
  pasan a ser links a GitHub.
- **El pie:** sólo las fuentes que la app usa (fuera Runways since 2011, Wish y «Piden cuenta: Pinterest, TikTok»).

Probado con Playwright a 1400 y 393 px en todas las vistas, sin errores; el laboratorio del K-means funciona plegado.
Versión anterior en `diseno/prototipos/versiones_de_la_app/app_2026-11-04_3dde1b6_antes_de_sacar_lo_de_cursada.html`.

## 2026-11-04 · La presentación sale de la app publicada

La presentación de la Entrega 3 se servía en `/ciclo/presentacion/`, dentro del sitio del producto, con el título
«CICLO · Entrega 3» y la universidad en pantalla. Pasa a `entregas/entrega_3/presentacion/`: queda en el repositorio,
completa, y se abre con un servidor local. El sitio publicado es sólo la app. Ya se presentó el 03/11, así que su link
público dejó de hacer falta; el guion y el readme dicen dónde está ahora.

**Lo que queda pendiente, y lo tiene que hacer Felipe:** la dirección de Netlify es `ciclo-udesa.netlify.app`. Renombrar el
sitio (por ejemplo, a `ciclo-moda`, que está libre) es un cambio de dominio y no se hace sin su autorización explícita.

## 2026-11-04 · El papel, con la entrada por el vínculo

Las hojas en papel volvieron a la entrada de antes, para corregirlas en clase con el flujo que tiene la app: 01 ¿Para
quién diseñás?, 02 ¿Trabajás para una marca o por tu cuenta?, 03 la categoría. La 05 deja de ser «¿Sigue vigente?» y
pasa a ser Tendencias por tu cuenta, con Explorar donde la marca espera; la 07 y la 08 (Diseñar) son por tu cuenta, por
eso dicen Explorar. En el mapa sale la flecha de la categoría a Diseñar. Las tarjetas de Tendencias pierden la paleta
del catálogo sintético, como en la app. Se exportaron de nuevo las siete hojas que cambiaron.

## 2026-11-10 · Lo que devuelve la IA, filtrado: primero la respuesta (prompt v7)

**Devolución de la Entrega 3, criterio 3 (5/10).** «Hoy parece que no hay filtro sobre lo que devuelve la IA: tienen que
filtrar y curar ese contenido. Como usuario, tengo que leer muchas cosas que no aportan valor por igual.»

**Lo que pasaba.** El chat (prompt v5) devolvía de 2 a 4 oraciones en un párrafo, y la primera era casi siempre una
aclaración («De 2025 y 2026 no tengo lectura porque…»). Abajo venían la señal, la serie, la lista de datos y los
botones, todo con el mismo peso.

**Decisión.** La respuesta se parte en tres campos con límite, y la app los muestra con tres pesos:
la **conclusión** (una frase, hasta 20 palabras, en Subtítulo, con la señal al lado si la pregunta pide decidir), el
**respaldo** (una frase con el número, su fuente y su período, en Cuerpo) y, plegado bajo «Detalle y series», el
**detalle** (0 a 2 oraciones: prestado, CLIP, no medido, el corte de 2024) con las series y los datos citados. Se puede
dejar de leer después de la primera línea. Las reglas de los datos no cambian. Prompt nuevo en
`prompts/prompt_asistente_v7.md`; la v5 queda.

**Tres corridas hasta que anduvo.** Seis preguntas reales con `codigo/probar_asistente.js`, cada vez.
1. Primera: el formato funcionó, pero el modelo coló un id («señal de material_gamuza»), repitió la señal al principio
   de la conclusión («Esperar · Esperar, la falda…») y a los lunares contestó «Sí, están volviendo» con −3 puntos de
   búsqueda como respaldo. La etapa del K-means dice «en retorno», pero la búsqueda todavía cae.
2. Con una regla nueva (si el número va en contra, la conclusión dice las dos cosas) y otra sobre CLIP, retrocedió: a
   «¿Qué color va con un jean baggy?» contestó «No lo sé», aunque el dato existe (azul medio, 48 % de los looks, CLIP).
   La regla sobre CLIP lo había hecho dudar de los colores. Los lunares seguían igual.
3. Con dos ejemplos de ese patrón en vez de más reglas, las seis salen bien: «Azul medio, el que más aparece con jean
   baggy en pasarela» con el detalle de que es CLIP; «Todavía no: la etapa dice que vuelve, pero la búsqueda sigue
   cayendo»; las botinetas ofrecen las zapatillas y los mocasines con su número. Con `gpt-oss-120b` y razonamiento bajo,
   un ejemplo enseña más que una regla.

**Lo que filtra la app.** El prompt no alcanza siempre, así que `asNormalizar()` borra los ids del texto y de los datos
citados, y saca la palabra de la señal si la conclusión empieza con ella (la señal va aparte, con su color y un «·»).
La corrida que queda en `datasets/pruebas/asistente_v7_respuestas.md` es la tercera, sin editar; sus datos citados
todavía muestran un id, porque el filtro de esa lista se agregó después.

## 2026-11-10 · «Cómo se arma una lectura»: la pirueta y el esquema de los datos, en una pieza

**Devolución.** Criterio 2 (5/10): «Debe quedar claro qué datos usan, para qué y cómo conviven en el modelo». Criterio 5:
«encontrar formas más simples de que se entienda esa complejidad».

**Por qué esta y no «Adiviná vos».** Felipe propuso dos piruetas. Adiviná vos, ya construida el 04/11, muestra el límite
del modelo, pero no contesta ninguna de las dos notas bajas. Esta sí, y no agrega una pantalla: reemplaza al esquema
estático de Método y hace innecesarias las explicaciones de El modelo. La recomendación fue de Claude y la elección
de Felipe.

**Lo que se corrigió de la idea antes de construirla.** La propuesta decía «las cinco capas se combinan en una sola
señal» y «sale una etapa y un color». No es así, y la pieza no puede contradecir el modelo:
- Al K-means entran **dos** fuentes (pasarela y búsqueda), con dos números cada una. Reddit, Shopping, Amazon y Lyst
  comprueban después y no entran: van aparte, en gris, sin animar.
- La pasarela de los jeans es **prestada**: Vogue mide «denim», así que baggy, rectos y skinny tienen la misma (en `KM`,
  `pn` y `pm` idénticos). Toda la diferencia sale de la búsqueda. Lejos de esconderlo, la pieza lo muestra: es lo que
  mejor explica por qué tres jeans tienen señales distintas.
- El K-means da la etapa; la señal sale de la etapa más el perfil, por una regla escrita (`CONSEJO`), no por IA.

**Qué es.** Siete pasos, cuatro segundos cada uno, que arrancan solos la primera vez que la pieza entra en pantalla
(no con movimiento reducido) y se pueden recorrer con los números: entra la pasarela, entra la búsqueda, cada curva se
vuelve dos números, los tres jeans contra los otros 14 atributos en la misma escala, el K-means junta a los que se
parecen, cada grupo toma el nombre de su etapa (baggy queda en Pico con el cargo; rectos y skinny, en Saturada) y el
perfil lo vuelve señal. Todo sale de las mismas funciones que usa la app (`REC`, `KM`, `kZ`, `kFit`, `kName`, `consejo`), así
que no puede contradecirla. Sin color nuevo: los cortes usan los tonos de gráfico y el único color de señal está en el
último paso.

**La nota que pide la consigna: qué IA, para qué y dónde frenamos.**
- *Qué capacidad usamos.* Dos, y las dos se ven trabajando: CLIP (un modelo de visión y lenguaje), que convierte las
  fotos de pasarela en una serie por atributo, y el K-means (aprendizaje no supervisado), que agrupa sin etiquetas.
- *Para qué.* Para que la etapa salga de los datos y no de nuestra opinión.
- *Dónde frenamos.* El modelo de lenguaje no narra la pieza: tendría que ver las series, y la regla es que nunca ve una
  fila. La pieza termina en la etapa; el paso a la señal es una regla escrita y se dice así. Y no predice: el último
  paso manda a «Adiviná vos», que muestra por qué.

**Lo que se fue.** El esquema de tres columnas de Método (04/11). Con él se fueron los links «Ver el modelo →» y «Ver
las marcas →»: Felipe decidió sacar El modelo y Marcas de la navegación (no ayudan a tomar una decisión). Las dos vistas
siguen abriendo desde su link directo (`#etapas`, `#marcas`) hasta que se resuelva qué queda de ellas.

Probado con Playwright a 1400 y 393 px, los siete pasos, sin errores de consola ni scroll horizontal.

## 2026-11-10 · La entrada, sin nada que sobre

**Devolución (Cristian e Iván, sobre la versión del 10/11).** «Tu elección anterior» desnivela las tres opciones: la
tarjeta marcada baja el nombre y las otras no. El botón «Continuar» relleno de azul pesa demasiado, y no hace falta en
los tres pasos. El nombre de cada tarjeta se subrayaba al pasar el mouse: ya está dentro de un cuadro, la línea sobra.

**Decisión.** Se va la función entera: la entrada ya no lee el perfil guardado para marcar lo de la visita anterior.
Entre que el botón vaya sólo al final o que no haya botón, elegí que no haya: tocar una tarjeta ya avanzaba, y
«Continuar» sólo existía para confirmar la elección anterior. Sin esa función no tiene trabajo. Lo elegido queda marcado
sólo si se vuelve un paso atrás dentro de la misma visita. «Volver» se queda como está. El perfil se sigue guardando para
los links que lo traen; lo único que cambia es la entrada.

La elección entre las dos opciones fue de Claude, a pedido de Felipe. Probado con Playwright a 1400 y 393 px: tres
toques llevan a Tendencias con el perfil elegido, sin errores de consola.

## 2026-11-10 · «Sólo estoy mirando»: la salida de la entrada, por lo que gana

**Devolución (Cristian e Iván).** Hacía falta una salida de la entrada para quien todavía no quiere contestar, pero
«continuar sin perfil» nombra algo que la persona no conoce: la app nunca le dijo que estaba armando un perfil. Iván
sugirió ir por el lado de «explorar», como el «explorar sin cuenta» de otras apps. Felipe pidió cinco textos pensados
desde lo que gana el usuario, no desde lo que se saltea.

**Las cinco.** «Sólo estoy mirando», «Ver todas las tendencias», «Explorar primero», «Mirar sin elegir» y «Entrar
directo». Felipe delegó la elección («hacé lo que te parezca»).

**Decisión: «Sólo estoy mirando».** Es lo que se le dice al vendedor en un local: cualquiera de moda la reconoce, no
nombra nada técnico y dice exactamente lo que pasa, que puede mirar todo sin comprometerse. Va debajo de las tarjetas,
en los tres pasos, como link y no como botón, para que no compita con las respuestas.

**Qué pasa al tocarla.** Las señales necesitan un perfil, así que la app usa uno general: una marca contemporary, sin
género. No lo esconde: en Tendencias, donde va «Tu perfil», dice «Estás mirando sin elegir: las señales son para una
marca contemporary», con un link a «Decime para quién diseñás». Al contestar la entrada, vuelve la línea de siempre.

Probado con Playwright a 1400 y 393 px: el link queda centrado, lleva a Tendencias y la línea cambia al elegir.

## 2026-11-10 · Tendencias: fuera el bloque negro, entran las curvas

**Devolución (Cristian).** El bloque oscuro de «qué gana y qué pierde terreno» obstruía la vista: era lo primero de la
pantalla principal y era un bloque de texto sobre fondo negro. Lo que más gustó de la versión nueva fue la animación de
«Cómo se arma una lectura», sobre todo el paso 1, donde las curvas se dibujan.

**Decisión.** El bloque sale y su lugar lo toman dos gráficos, «▲ Gana terreno» y «▼ Pierde terreno», con los tres
atributos que más ganan y los tres que más pierden. Son las mismas cuentas que tenía el bloque (`terreno()`: búsqueda
mundial corregida, 2022→2024, en puntos), pero contadas con la curva real de cada uno desde 2016, para que se vea si
el cambio es un salto, una caída larga o una vuelta. Al entrar, las curvas se dibujan de a una, como en el paso 1; al
final aparece el punto y el rótulo con los puntos ganados o perdidos. «↺ Ver de nuevo» repite la animación. Tocar una
curva abre su recorrido en El ciclo, como hacían las filas del bloque.

**Color.** Las curvas usan los colores de los gráficos (`--s1`, `--s2`, `--s4`). El único verde y rojo es el número,
que ya era la excepción fijada el 27/10 para «gana / pierde presencia». Sin fondo oscuro: el bloque era la única
excepción a «siempre claro», y se fue con él.

**Lo que no se tocó.** «Diseñar con esta estampa / corte / material» y «Pedir lectura en vivo» en la ficha: gustaron y
quedan igual.

## 2026-11-10 · Los «?», siempre en el mismo lugar

**Devolución.** Los «?» aparecían a veces centrados debajo del título, a veces a la izquierda y pegados al dato.

**Decisión.** Una sola regla para los 16 de la app: arriba a la derecha del bloque que explican, nunca a la izquierda ni
pegados a un número. Al abrirse no empujan el contenido: se abren como una tarjeta flotante, debajo del «?». El texto que
tiene al lado deja lugar para que no se pisen. Revisados uno por uno con Playwright, a 1400 y 393 px.

## 2026-11-10 · La pirueta, otra vez: «El brief»

**Devolución (Cristian e Iván, sobre «Cómo se arma una lectura»).** Cristian fue directo: está muy floja, no es un
juego, no tiene hook, no es interactiva. Iván la vio un poco mejor. O aparece una idea mejor, o la misma con una
ejecución visual espectacular. Lo que más gustó fue la animación de las curvas.

**La primera propuesta, descartada.** «¿Tenés ojo?»: una tarjeta con un atributo, cuatro botones de etapa, la tarjeta se
da vuelta y revela lo que dice el K-means. Felipe la descartó antes de construirla: «el juego es literal un memo test, no
innovaste nada». Y pidió pensarlo para el target: qué le divierte a un diseñador de ropa.

**La idea.** No adivinar lo que dice el modelo, sino jugar con él. Un diseñador no recibe atributos sueltos: recibe
briefs, y la tensión de su oficio es querer algo en el momento justo de su ciclo. Cada ronda es un brief de un cliente
(«Quiero una falda de cuero en la colección, y que llegue en su mejor momento») y la persona tiene cuatro movidas del
oficio para llevar el atributo a esa etapa:

| Carta | Qué es en la industria | Qué cambia en los datos |
|---|---|---|
| Lo sacás en tu desfile | Lo mostrás y otras marcas te copian | Pasarela 2022–23 ×1,5 |
| Lo usa una it-girl | Sale en street style y todos lo buscan | Búsqueda 2023–24 ×1,5 |
| Lo sacás de la colección | Las marcas lo dejan de mostrar | Pasarela 2022–23 ×0,6 |
| Va a liquidación | Termina en el outlet y la gente se cansa | Búsqueda 2023–24 ×0,6 |

Cada carta vuela al gráfico. La curva real se estira hasta los datos nuevos, los cuatro números corren y la ficha del
atributo se desliza por la pista de etapas (la etapa sigue siendo posición, no color). Menos movidas, más estrellas. Si
se pasa del límite, el brief queda sin cumplir y el juego muestra la jugada mínima. Al final, los cinco briefs arman
«Tu colección»: un line-up con las cinco prendas, la etapa a la que llegó cada una y lo que enseña cada brief.

**Por qué responde a la devolución.** Es un juego: tiene meta, límite de jugadas, puntaje y respuesta correcta. El hook es
del oficio: hacer que algo llegue a su punto justo. Es interactivo de verdad, porque el modelo responde a cada movida. Y
mientras se juega se aprende cómo lee el modelo, que era el 5/10 de rigor con los datos. Pico es búsqueda alta; la
pasarela sola satura; para quedar En retorno tiene que soltarlo la pasarela y cansarse la gente; En ascenso es la
pasarela empujando fuerte.

**El rigor detrás del juego.** Los cuatro números se recalculan con la cuenta del modelo. Escalar lo reciente por f da
nivel = mín(1, nivel · f) y momento = (1 + momento) · f − 1, porque el momento compara lo reciente contra 2020–21. El
atributo se ubica en el grupo más cercano sin reentrenar, igual que una tendencia nueva. Las series de la app no
reproducen la búsqueda detrendeada del K-means, así que el juego mueve los números del modelo y la curva es su
ilustración; las dos se estiran por el mismo factor.

Los cinco briefs y su jugada mínima salen de probar todas las combinaciones de hasta cuatro cartas sobre los 13
atributos que tienen serie en la app:

| Brief | Hoy | Meta | Jugada mínima |
|---|---|---|---|
| Floral | Saturada | Pico | it-girl |
| Cuero | En retorno | Pico | it-girl ×2 |
| Jeans baggy | Pico | En retorno | sacarlo de la colección + liquidación |
| Buzo / hoodie | Saturada | En ascenso | desfile ×2 |
| Lunares | En retorno | Pico | desfile + it-girl ×2 |

Corset, que estaba en la propuesta, no se puede usar: el modelo no lo mide. La pasarela del baggy es la de todo el
denim, y el brief lo dice. Al final, el juego aclara que las movidas son un juego (nadie movió los datos de verdad) y
que lo real es la cuenta.

**Dónde vive.** Discreto: en «Más», en el lugar de «Adiviná vos» (que sigue abriendo por su link), y con un acceso desde
Tendencias y otro al final de «Cómo se arma una lectura», en Método. No aparece solo ni interrumpe Diseñar.

La idea y la construcción fueron de Claude, después de que Felipe descartara la primera y pidiera pensarla para
diseñadores. Probado con Playwright a 1400 y 393 px: los cinco briefs se cumplen con su jugada mínima, sin errores de
consola ni scroll horizontal.

## 2026-11-10 · Tendencias: cinco y cinco, y nada debajo del gráfico

**Devolución (Felipe).** El gráfico animado por año es lo que buscaba y se queda. Pero muestra pocos atributos: hay que
sumar al menos jeans, gamuza y falda, y dos o tres más con serie propia que un diseñador reconozca. Y el link que estaba
debajo («¿Podrías llevar los lunares a Pico? Jugá El brief») no funciona y distrae de la animación.

**Decisión.** Cinco por lado, elegidos a mano entre los que más se mueven en la búsqueda mundial 2022→2024, todos con
serie propia:

| Ganan | Pierden |
|---|---|
| Jeans baggy +50 | Blusa −31 |
| Gamuza +29 | Vestido cruzado −26 |
| Falda maxi +21 | Polera −26 |
| Falda mini +17 | Vestido slip −19 |
| Trench +12 | Corset −17 |

Quedan afuera las fibras que suben tanto o más que estos (lana +20, popelina +19, merino +17): se buscan como insumo y no
le dicen nada a un diseñador sobre qué diseñar. Que es una selección está dicho en el «?», con la lista completa en El
ciclo. Los rótulos se ordenan a la altura donde termina cada curva y no se pisan, también en el celular. El link al juego
sale; el juego se rehace.

## 2026-11-10 · «El brief», rehecho desde cero: diseñar, y enterarse si tuviste ojo

**Por qué falló el de las cartas (Felipe).** Las cartas con gráficos confundían: pedían leer curvas para jugar, y eso no
es jugar, es estudiar. Lo que un diseñador hace y le divierte es diseñar, y después enterarse si tuvo buen ojo.

**El juego.**
1. *El brief.* Una tarjeta con la casa, la temporada y la prenda («Loewe · Otoño 2028 · Un abrigo») y un look real de
   Vogue Runway. Zara, H&M y COS no desfilan: su foto es la referencia de lujo que van a bajar a la calle (Chanel, Bottega
   Veneta, The Row). La temporada es el horizonte al que decide cada categoría en la app (`PERFIL.hasta`: fast fashion
   2026, contemporary 2027, lujo 2028).
2. *Diseñás.* Tres toques con las tarjetas de Diseñar (forma, material, estampa) y la barra de lo elegido abajo. Sin
   señales a la vista, para que el juego no se resuelva solo.
3. *El veredicto, con ritmo.* Primero un titular en lenguaje de moda («Te adelantaste: el fast todavía no lo copió»).
   Después, de a una, las tres elecciones con su momento y su número. Después, qué te subió el puntaje y qué te lo
   bajó. Al final, el golpe: el mismo look puntuado para tres casas, y la del brief, en negro.

**El puntaje.** Cada opción tiene su serie de búsqueda mundial (Google Trends, corregida, la misma de Tendencias) y de ahí
sale su momento:
- **Baja** si perdió más de 3 puntos entre 2022 y 2024.
- **Quieto** si se movió entre −3 y +3.
- **Pico** si ganó y está en su techo (el nivel 2023–24 llega al 80 % de su máximo).
- **Sube** si ganó y todavía no llegó.

Las tres elecciones pesan lo mismo. Lo que cambia por casa es la lógica de la moda, que fijó Felipe: «sube por el lujo y
se pone malo por el fast: las marcas de lujo lo ponen de moda y sube, y después lo copian los de fast y baja».

| | Sube | Pico | Quieto | Baja |
|---|---|---|---|---|
| Lujo (Chanel, Loewe, Prada) | 10 | 4 | 5 | 1 |
| Contemporary (COS) | 7 | 10 | 5 | 2 |
| Fast fashion (Zara, H&M) | 3 | 10 | 5 | 2 |

Es una regla del juego y se dice así en el «?»: no es un pronóstico ni la regla de las fichas (`CONSEJO`), que sigue
igual. El momento sale de las series y la regla, de cómo se mueve la moda. Las opciones se eligieron para que en cada
paso haya de los cuatro momentos: el baggy está en pico, el recto y el skinny bajan, la gamuza y la lana suben, el cuero
está quieto, las rayas y el floral están en pico, el tie-dye baja.

**Fotos de Vogue.** Por decisión de Felipe, las fotos de los briefs son de Vogue Runway, el mismo corpus que usa CLIP, con
la casa, la temporada y la fuente al pie. Se muestran desde los servidores de Vogue, como ya hacían «Ver referencias de
pasarela» y Buscar por imagen: no se descargan ni se suben al repositorio. Sigue sin licencia declarada: está dicho en la
verificación del 13/10.

**Dónde vive.** En «Más» y al final de «Cómo se arma una lectura», en Método («¿Tenés ojo para Chanel?»). No aparece solo.
El juego de las cartas sale entero.

Probado con Playwright a 1400 y 393 px: el brief, los tres pasos y el veredicto, sin errores ni scroll horizontal.

## 2026-11-10 · Tendencias: cinco lecturas que rotan

**Pedido (Felipe).** El gráfico mostraba una sola cosa y se quedaba ahí. Tiene que ir cambiando de vista, como la
secuencia de Método, para que al mirarlo un rato se vean cosas distintas.

**Las cinco, en este orden.** Cada una dura nueve segundos y entra animada. La pausa es automática al pasar el mouse;
también hay botón. Abajo están los nombres de las cinco, para saltar a cualquiera, y el de la que está activa se llena
como una barra de progreso.

| # | Lectura | Qué muestra | De dónde sale |
|---|---|---|---|
| 1 | Qué sube y qué baja | Cinco que ganan y cinco que pierden, con su curva desde 2016 | `terreno()`, 2022→2024 |
| 2 | Qué está en su máximo | Barras del nivel 2023–24 sobre su máximo histórico: tote 98 %, floral 96 %, mocasines 94 % | La serie, desde 2004 |
| 3 | Cuándo picó cada uno | Catorce atributos en el año de su máximo, del skinny (2010) al baggy y el floral (2024); el punto viaja hasta su año | El año del máximo |
| 4 | Lo que vuelve | Floral, mocasines y lunares, con sus dos picos y los años entre uno y otro (7, 8 y 7) | `cicloDe()`, la regla de El ciclo |
| 5 | Uno contra otro | Dos curvas en la misma escala y el año en que se cruzan: skinny y baggy (2021), blusa y corset (2022), zapatillas y mocasines (2023) | El cruce de las dos series |

Todas usan la misma serie (búsqueda mundial corregida, hasta 2024), así que ninguna contradice a otra ni al resto de la
app. Tocar un atributo abre su recorrido. El alto del bloque es el de la lectura más alta, para que la página no salte al
rotar. En el celular, cada lectura se arma al ancho de la pantalla. Con movimiento reducido no rota sola.

**El acceso al juego.** Tendencias vuelve a tener uno, pero al final de la página y no debajo del gráfico: «¿Tenés ojo
para Chanel? Jugá «El brief» →».

Probado con Playwright a 1400 y 393 px: las cinco lecturas, sin errores ni scroll horizontal.

## 2026-11-10 · Fotos de Vogue en Tendencias y El ciclo

**Pedido (Cristian e Iván, y la decisión de Felipe).** Las estampas, materiales y prendas de Tendencias y de El ciclo
tienen que mostrarse con fotos reales, no con ilustraciones. Los cortes conservan la silueta, que gustó, combinada con la
foto. La fuente la decidió Felipe: Vogue Runway, el mismo corpus que ya usa CLIP.

**Lo que cambia respecto de la licencia.** El 13/10 se dibujaron las siluetas porque las fotos de Vogue no tienen licencia
declarada, y eso no cambió. Lo que cambió es la decisión: se muestran igual, como ya se mostraban en «Ver referencias de
pasarela» y en Buscar por imagen. Se cargan desde los servidores de Vogue, no se descargan ni se suben al repositorio, y
cada una lleva diseñador, temporada, año y «Vogue Runway» al pie. El riesgo queda dicho, no escondido.

**Cómo se eligió cada foto.** Con el mismo CLIP de la app: el codificador de texto (Xenova/clip-vit-base-patch32, el
mismo modelo, en el navegador) convierte una frase por atributo, como «a runway look with polka dots», en un vector.
Ese vector se compara con los 14.000 looks del índice, desde 2016, tomando un look por diseñador. De los seis más
parecidos se eligió uno a ojo. Donde ninguno mostraba el atributo, no hay foto y queda el dibujo: popelina, evasé, capa,
corderoy, jean skinny y casi todos los materiales sin forma (seda, gasa, tul, organza, satén, pedrería). Hay 38
atributos con foto, y se revisaron que no se repitiera ninguna.

**Cómo se ven.**
- *Tendencias:* la foto ocupa el cuadro de la tarjeta. En los cortes (amplio, medio), la silueta va en una pastilla
  blanca arriba a la derecha, la opción 1 de las tres que se propusieron. El ajustado no tiene foto que lo muestre, así
  que conserva su silueta sola.
- *El ciclo:* la foto va arriba de cada tarjeta que tiene una.
- *Recorte:* cada foto mira donde está el atributo. Para jeans, mocasines, shorts y faldas, el recorte baja hasta las
  piernas o los pies.

Probado con Playwright a 1400 y 393 px, sin errores ni scroll horizontal.

## 2026-11-10 · Tendencias: lo que vuelve, el año una sola vez y la foto del skinny

**«Lo que vuelve» no se entendía.** Mostraba tres curvas chicas con «7 años entre picos (2012 y 2019)» y había que
deducir qué significaba. Pedido de Felipe: decirlo como frase, no como medida. Ahora muestra un atributo por pasada
(floral, lunares, mocasines y animal print, rotando) con la frase arriba: «Los lunares picaron en 2012. Volvieron a
picar en 2019. Entre una vuelta y la otra pasaron siete años.» El gráfico acompaña la frase: la curva, los dos picos
con su año y el tramo entre ellos sombreado una sola vez, con «siete años» debajo. Sin ejes, porque los años ya están en
los picos. Los picos son los mismos de `cicloDe()` en El ciclo. Se eligieron cuatro con dos picos claros; se dejaron
afuera los que tienen el primer pico en 2010, porque ahí empieza la serie y ese pico puede ser «2010 o antes».

**El año duplicado en «Cuándo picó cada uno».** Se probaron las dos versiones. Queda el año al lado del punto, sin años
en el eje: en el celular el eje sólo entra con tres años (2010, 2017, 2024) y no deja leer 2015 o 2021. Las líneas
verticales quedan, sin número, como ritmo.

**Foto del jean skinny.** Con el mismo método del 10/11 (CLIP texto → look, a ojo entre los mejores), pero buscando con
cuatro frases y desde 2010, porque el skinny picó antes de 2016 y en los looks recientes casi no aparece. Quedó Helmut
Lang, otoño 2010: jean negro ajustado, botas. Con la misma búsqueda aparecieron también cargo (Greg Lauren, primavera
2023), evasé (Ralph Rucci, otoño 2011), capa (Public School, otoño 2014) y satén (Valentin Yudashkin, primavera 2014),
que hacían falta para el juego. Popelina, corderoy y los materiales sin forma (seda, gasa, tul, organza, pedrería)
siguen sin foto que los muestre.

## 2026-11-10 · El brief: fotos en todas las opciones

**Pedido de Felipe.** Que las fotos lleguen a todas las elecciones del juego, no sólo a la foto del brief.
Ahora cada opción de los tres pasos (forma, material y estampa) muestra su look de Vogue Runway, el mismo de
Tendencias (`FOTO_ATR`), con diseñador, temporada y año al pie. En el primer paso, que es la forma, la silueta queda
en la esquina, igual que en los cortes de Tendencias. El veredicto usa la misma foto, chica, al lado de cada elección.
Las 27 opciones tienen foto; las cinco que faltaban (skinny, cargo, evasé, capa y satén) se buscaron con el mismo método
(ver la entrada anterior). Si alguna opción se quedara sin foto, vuelve al dibujo.

**Colores: no hay paso de color en el juego, y no se agrega.** El juego puntúa cada elección con su serie de búsqueda
(GREL, 2022→2024), y los colores no tienen serie de búsqueda: lo que CICLO sabe de color sale de CLIP en la pasarela
(Diseñar), que es otra capa y no se puede mezclar en el mismo puntaje. Si se quisiera, el color podría mostrarse en
Diseñar con un look de Vogue de ese color en lugar del círculo plano (CLIP: «a monochrome red outfit»), pero eso es
Diseñar, no el juego, y queda propuesto, no hecho.

**Fuente y licencia, anotadas.** La fuente está en `datasets/fuentes_y_descargas.md` (Vogue Runway, «Fotos que muestra
la app») y en esta entrada y la del 10/11 sobre Tendencias: sin licencia declarada, cargadas desde los servidores de
Vogue, sin copia en el repo, con crédito al pie.


## 2026-11-10 · Uno contra otro: elegís vos

**Pedido de Felipe.** Poder comparar dos atributos elegidos sin salir de Tendencias y sin sumar controles. Se eligió
la opción que no agrega nada en reposo: en «Uno contra otro», los nombres de las dos curvas son los selectores (en azul,
que en CICLO quiere decir «se puede tocar», subrayados con el color de su curva). Al tocarlos se abre la lista nativa
del sistema con los atributos que tienen serie. Elegir frena la rotación, el botón pasa a «Seguir» y el subtítulo dice
«elegiste vos». Con «Seguir» la rotación sigue; cuando vuelve a «Uno contra otro», retoma los pares de siempre. Se
descartó una sexta pastilla «Comparar» con dos desplegables: suma justo la complejidad que se venía sacando.

**Dos fotos más.** Bouclé (DKNY, otoño 2011) y popelina (Zanini, primavera 2022), con el mismo método. Quedan sin foto
corderoy y los materiales sin forma (seda, gasa, tul, organza, pedrería).

## 2026-11-10 · Revisión: «Buscar por imagen» y «Preguntar» en una sola pantalla

**Pedido de Felipe.** Eran dos secciones que hacían cosas parecidas. Son una sola: el lugar donde le mostrás algo a
CICLO y te devuelve una lectura. Nombre elegido por Felipe entre cinco propuestas (Revisión, Corrección, Mostrale, La
prueba, Lectura): **Revisión**, como la revisión de colección con la dirección creativa. Sirve para una marca y para
alguien por su cuenta, y no da por hecho que haya un error. El menú queda con un ítem menos: Tendencias · Diseñar · El
ciclo · Revisión · Más.

**Cómo es.**
- *Vacía:* un solo compositor, con el cuadro para soltar la imagen pegado al campo de la pregunta, y el botón «Leer».
  Debajo, cinco looks de pasarela para probar sin subir nada, y preguntas de ejemplo. No pide la clave de entrada.
- *Con imagen:* CLIP la lee en el navegador y aparece «La lectura». Primero, qué vio CICLO: chips que se sacan y se
  agregan (los 17 atributos que CLIP sabe leer), marcados como interpretado. Corregir rehace la lectura al instante, sin
  llamar a ningún modelo. Después, qué dice el dato: una fila por atributo con la señal de tu perfil (`señal()`), la
  frase de El ciclo (`cicloDe()`) y el número, o «sin serie de búsqueda» si no la tiene. Después, las curvas de los
  que tienen serie, en la misma escala, con el año de cada pico. Por último, una devolución: qué va, qué cambiaría y,
  si algo pierde terreno, qué probar en su lugar, de la misma familia y ganando terreno. Plegados: los looks parecidos
  y en qué años se concentran.
- *Devolución sin clave:* la arman reglas fijas, y lo dice («armada con reglas, no con un modelo de lenguaje»).
- *Devolución con clave:* «Leer» con imagen y sin pregunta manda «Revisá este diseño: qué está bien y qué cambiarías».
  El modelo recibe la pregunta, los chips (los agregados a mano, marcados así) y las métricas ya calculadas de esos
  atributos, nunca una fila. La respuesta mantiene el formato v7: conclusión, respaldo con número, detalle plegado. Las
  curvas de los atributos que nombra pasan de plegadas a visibles, debajo del respaldo.
- *Sin imagen:* funciona como Preguntar. Si no hay clave, los tres pasos para activarla.

**Lo que no se perdió.** El modelo nunca ve una fila; medido contra interpretado; «Qué se le mandó al modelo»; el
formato corto. El prompt nuevo es `prompts/prompt_asistente_v8.md`: el v7 más una regla para la revisión (qué va y qué
cambiarías, un número por cada uno, y un cambio sólo hacia algo que gana terreno en la misma familia). El v7 no se tocó.

**Lo que se sacó.** El histograma de años de los looks parecidos pasa a una frase dentro de «Looks de pasarela
parecidos». La explicación de cómo se validó CLIP pasa al «?» de la pantalla. Los links viejos (`#consulta`,
`#asistente`) abren Revisión.

**El color, afuera.** El ejemplo de Felipe («el color ya pasó su pico en 2022») no se puede hacer hoy: CLIP sólo lee
los 17 atributos del modelo, que no incluyen colores, y los colores no tienen serie de búsqueda. Felipe no eligió
entre los dos caminos propuestos (enseñarle colores a CLIP y mostrarlos sólo con dato de pasarela, o dejarlos afuera),
así que por ahora quedan afuera, sin inventar nada.

Probado con Playwright a 1400 y 393 px: un look del índice, una foto real subida (CLIP bajó el modelo y leyó «Jeans
baggy, 0,48»), chips sacados y agregados, «Leer» sin clave y, con la respuesta de Groq simulada sólo en la prueba (nunca
en las capturas), que al modelo le llega lo que leyó CLIP y ninguna fila de datos.

## 2026-11-10 · El gate: «Sólo estoy mirando», sólo en la primera pregunta

**Pedido de Felipe.** En la segunda y la tercera pregunta la salida sobra: si ya elegiste para quién diseñás, no estás
sólo mirando. Ahora aparece únicamente en «¿Para quién diseñás?». Quien la quiera vuelve con «Volver», que sigue en
todas. El resto del gate no se tocó. Probado a 1400 y 393 px: visible en la primera, oculta en la segunda y la tercera,
visible de nuevo al volver.

## 2026-11-10 · Las marcas llegan al modelo

**El problema.** El modelo contestaba que no sabía de marcas, y sí sabemos: el Lyst Index (`LYST`, el ranking
trimestral de Q1-18 a Q2-26), las lecturas de ciclo de `HIST` (Off-White, Miu Miu, Loewe, Gucci, COS…) y el catálogo
real de Zara de febrero de 2024. No se los mandábamos.

**Qué se hizo.** `codigo/armar_datos_llm.js` suma dos secciones a `app/llm/ciclo_datos.md`:
- *Marcas: el ranking* (va siempre, cinco líneas): qué es el Lyst Index, el corte de Q1-26, el top 5 al cierre de cada
  tramo y que Zara y H&M nunca entraron (COS y Massimo Dutti, del mismo grupo, sí).
- *Marcas* (una línea por marca, sólo las que nombra la pregunta): trimestres en el top 20, mejor puesto, cuándo entró
  y si sigue, cómo se movió en el último año, el tramo nuevo aparte, y la lectura de `HIST` si la hay. Zara trae lo que
  mide su catálogo de febrero de 2024 (38 prendas amplias contra 5 ajustadas, cuero, punto, gamuza…), nunca las fichas
  «Zara 2018–22», que son sintéticas.

**El corte de Q1-26.** Cada número se calcula dentro de un tramo: tramo 1, Q1-18 a Q4-25; tramo 2, Q1-26 en adelante.
El «último año» de una marca es Q1-25 → Q4-25, nunca Q4-25 → Q1-26. El tramo 2 se lista aparte, sin compararlo.

**Sin filas.** Al modelo no le llega la serie trimestral de ninguna marca, sólo esas métricas ya calculadas.

**El puente marca + prenda.** «Jeans» y «jean» se sumaron a los sinónimos de los tres cortes, así «¿cómo están los
jeans de Balenciaga?» trae la línea de Balenciaga y las fichas de los jeans (antes, sólo la marca). Medido: unos 3.200
tokens de datos para esa pregunta, dentro del plan gratis de Groq.

## 2026-11-10 · CLIP lee colores en Revisión

**Pedido de Felipe.** Que Revisión lea el color del diseño, como en el ejemplo «el color ya pasó su pico».

**Cómo.** Los mismos 10 colores de Diseñar (`codigo/diseno_catalogo.json`, `colores_generales`), cada uno con tres frases
en inglés («a runway photo of a black outfit», …) pasadas por el mismo CLIP de la app. Los vectores están en
`app/clip/colores.json` (44 KB, se bajan con el índice); `codigo/calcular_colores_clip.mjs` los reproduce. Para una
imagen, CLIP elige el color más parecido y sólo lo muestra si su probabilidad pasa 0,6.

**Por qué 0,6 y no 0,35 como los atributos.** Vogue no etiqueta colores, así que no hay validación formal. Se revisó a
ojo una muestra del índice (9 looks al azar por color entre los que pasan el umbral). Con 0,35, más o menos 6 de cada
9 bien; azul marino y beige fallaban seguido. Con 0,6, 64 de 81 bien (79 %): negro y blanco casi siempre, beige y
verde los que más fallan, y el marrón nunca pasa (CLIP lo lee como beige). Pasan unos 3.700 de los 14.000 looks: es
preferible no decir el color a decir uno equivocado.

**Qué dice del color.** Los colores no tienen serie de búsqueda, así que no reciben señal de entrar o salir. Lo que hay
es cuánto aparece ese color en la pasarela según CLIP (el mismo cálculo de Diseñar: % de looks en 2022–23 y cambio
desde 2018–19), marcado «interpretado · CLIP». En la devolución va aparte, como «Color», con «describe, no recomienda»,
y no entra en la conclusión. Se puede agregar o sacar como cualquier chip.

**Un error que apareció y se corrigió.** Probando con un trench, la devolución decía «trench viene perdiendo terreno»
cuando la búsqueda sube +12: la señal «Salir» venía de la etapa del K-means (saturada), no de la búsqueda. Ahora el
porqué nombra de dónde sale: «está saturada según el modelo, aunque la búsqueda sube».

**Lo que todavía no se puede.** Decir «el color picó en 2022»: no hay serie anual de color. La pasarela por color existe
sólo como dos períodos (2018–19 y 2022–23).

## 2026-11-10 · Prompt v9: empezar por lo que sí tenemos

**El problema (crítica de Cristian, Entrega 3).** «Tengo que leer muchas cosas que no aportan valor.» Si algo no estaba
medido exacto, la respuesta arrancaba por eso («No lo sé: CICLO no mide botinetas») y ahí se quedaba.

**La regla nueva, que cambia el orden y no la honestidad.** La conclusión y el respaldo cuentan lo que los datos sí
tienen sobre el tema; lo que falta va al final, como última oración del detalle, corta; nunca se dice tener lo que no
está. El puente se busca siempre: para un atributo sin serie, hermano, padre o atributo suelto (como antes); para una
prenda de una marca, la línea de la marca más las fichas de la prenda, y el cruce marca × prenda, que no existe, se dice
al final. Marcas: nombrar el tramo de cada puesto de Lyst y nunca comparar a través de Q1-26. Ejemplos nuevos para
botinetas, jeans de una marca y una marca sola. Versionado en `prompts/prompt_asistente_v9.md`; v7 y v8 quedan.

**Dónde va lo que falta.** En la última oración del detalle, que la app muestra plegado. Se eligió así para no tocar la
pantalla antes de discutir el rediseño; si se quiere a la vista, es un campo aparte («falta») y una línea al pie de
cada respuesta.

**Sin probar todavía con el modelo.** En esta sesión no había clave de Groq. `codigo/probar_asistente.js` quedó con las
seis preguntas del pedido (jeans de Balenciaga, Prada, qué sube más, qué material, botinetas y una con imagen) y se
corrió con una clave falsa para comprobar que recorre las seis, imagen incluida, y que sólo falla Groq. Con la clave:
`GROQ_KEY=gsk_… IMAGEN=foto.jpg node codigo/probar_asistente.js` → `datasets/pruebas/asistente_v9_respuestas.md`.

## 2026-11-10 · Materiales: algodón en abrigos y materiales por prenda en El brief

**Lo que estaba mal.** El juego ofrecía los mismos seis materiales para las cuatro prendas (cuero, gamuza, lana, lino,
satén, tweed): no salían de `MATERIAL_POR_PRENDA`, y el algodón no aparecía nunca. En Diseñar, los abrigos no tenían
algodón.

**Lo que se hizo (la lista que aprobó Felipe).**
- `MATERIAL_POR_PRENDA`: algodón en abrigos (chore jacket, field jacket). `codigo/taxonomia.py` se volvió a correr;
  `TAX` cambia sólo ahí.
- El brief: cada prenda saca sus materiales de esa lista, entre los que tienen serie de búsqueda (si no, no se pueden
  puntuar), con el algodón en todas.
  - Pantalón: algodón, corderoy, lana, lino, cuero, gamuza.
  - Falda: algodón, popelina, lino, tweed, cuero, satén.
  - Vestido: algodón, popelina, lino, seda, satén, cuero.
  - Abrigo: algodón, cuero, gamuza, lana, tweed, bouclé.
- El denim queda afuera del juego: no tiene serie propia de material (sólo los cortes de jean) y no se presta.
- Fotos nuevas, con el mismo método: algodón (Tomas Maier, pre-fall 2016), corderoy (Band of Outsiders, otoño 2012) y
  seda (The Row, primavera 2017).

**Un arreglo de paso.** `codigo/taxonomia.py` no corría desde que se sumó el plan 4 de Trends (la prueba mensual por
temporada): esas filas no son hojas de la taxonomía (`material:cuero`). Ahora el script las saltea y la salida es la de
antes, más el algodón.

## 2026-11-10 · Tiza: la mesa y la conversación (layout A+B)

**El nombre.** «Revisión» no convenció. Entre ocho propuestas pensadas desde el oficio (Tiza, La prueba, Mesa,
Enchinchada, Corrección, Lectura, Otra mirada, Mostrale), Felipe eligió **Tiza**: la tiza del sastre con la que se marcan
las correcciones sobre la tela. Dice «corregir» sin decir «error», y no es un personaje ni un dibujo. Los links viejos
(`#consulta`, `#asistente`, `#revision`) abren Tiza.

**El problema de formato.** El lugar donde se veía la imagen era el mismo donde se soltaba, y todo iba en una sola
columna: lo que estabas mirando se iba para arriba con cada respuesta.

**Las referencias que se miraron.** A: pantalla partida (Claude Artifacts, ChatGPT Canvas, Daydream en moda: chat a un
lado, resultados al otro). B: imagen arriba y un panel que sube (Google Lens multisearch). C: asistente encima de la
página (Zalando, Amazon Rufus). D: hilo con tarjetas (la Revisión de antes, Perplexity). Se eligió A en escritorio y B en
el celular, con la misma estructura.

**Cómo quedó.**
- *Escritorio:* a la izquierda, ~62 %, la mesa. A la derecha, la conversación, con el campo fijo abajo, «＋ Imagen» y el
  enlace para activar la respuesta escrita. La imagen se puede soltar en cualquier parte: aparece un velo «Soltá la
  imagen para que CICLO la lea» y la imagen va a la mesa, nunca encima de lo que estás mirando.
- *Celular:* la mesa fija arriba (hasta 42 % de la pantalla, se puede achicar), la conversación corre debajo y el campo
  queda fijo al pie. Se hizo con CSS (sticky), no con un panel arrastrable: es más simple y anda igual.
- *Qué muestra la mesa:* vacía, lo que más sube (tres fotos de pasarela y sus curvas) y cinco looks de ejemplo. Con una
  imagen, tu diseño grande, lo que leyó CLIP (chips que se corrigen, con color), qué dice el dato, las curvas y los looks
  parecidos. Con una pregunta, lo que nombra: una marca muestra su recorrido en Lyst, con los dos tramos separados por el
  corte de Q1-26 (nunca unidos); Zara, su catálogo de febrero de 2024; un atributo, su foto y su curva.
- *La conversación:* la respuesta corta (conclusión, dato, detalle plegado), y cada mensaje con «Ver en la mesa», que
  vuelve a mostrar lo suyo. La lectura de una imagen trae la devolución armada con reglas y sigue a los chips.
- *Sin clave:* la mesa igual muestra lo que CICLO tiene sobre la pregunta, y la conversación lo dice: «Lo que CICLO tiene
  sobre esto está en la mesa. Para que te lo escriba, activá la respuesta escrita». Antes, sin clave, sólo había un error.
- *Preguntas sugeridas,* desde el arranque y en una fila: ¿Qué está subiendo más ahora?, ¿Cómo está Zara?, ¿Cómo está
  Prada?, ¿Qué material le va a un jean baggy?, Mostrame qué se parece a esto (con imagen, los looks parecidos van a la
  mesa; sin imagen, pide una).

**Lo que no se perdió.** El modelo nunca ve una fila; medido e interpretado marcados en cada pieza de la mesa; «Qué se le
mandó al modelo»; el formato corto.

Probado con Playwright a 1400 y 393 px: vacía, Prada, Zara, jeans de Balenciaga, una foto subida, «qué se parece» y, con
la respuesta de Groq simulada sólo en la prueba, que la mesa sigue a lo que nombra la respuesta (gamuza y lana). Sin
errores ni scroll horizontal.

## 2026-11-16 · El making of vuelve, corto, para la Entrega 4

**El pedido.** La consigna de la Entrega 4 no pide láminas: pide app operativa, IA en tiempo real, el racional, la
pirueta y la demo en vivo; el criterio 5 pide cubrir en los 10 minutos los criterios 2, 3 y 4 y dar el repositorio. Se
descartaron las cinco láminas que se habían pensado primero. La devolución de la Entrega 3 (mostrar primero el flujo de
la app y simplificar) pone a la demo en el centro.

**Lo que se hizo.** `app/presentacion/` vuelve a existir, publicado con la app, sobre el motor del making of del 03/11
(`presentacion_2026-11-03_abd5939_making_of.html`): una página que se recorre con ← →, con un link por lámina y notas con
la N. Con el lienzo de la app de hoy (#f5f5f7, tarjetas blancas). Doce láminas, en formato making of (qué pedimos, qué
salió, dónde pivoteamos), en tres secciones y los links:
- *Los datos* (5): el esquema de qué entra y qué comprueba, la clave atributo × año con la ficha real de Jeans baggy, el
  pivot de predecir a leer el presente, medido / interpretado / prestado, y la prueba con Reddit.
- *La IA* (3): qué recibe y qué devuelve (una línea real de `ciclo_datos.md`), el system prompt v9 entero, y el pivot
  de v8 a v9 tras la crítica de Cristian. El ejemplo de respuesta es texto textual del prompt, no una respuesta inventada.
- *Del diseño al código* (3): el prototipo de Figma, «muy IA» con la referencia de Iván, y cómo quedó.
- *Links*: app, repositorio, racional y el QR.
Sin portada, sin cierre y sin la firma de la materia. Probado con Playwright a 1400 y 393 px: sin errores ni scroll
horizontal; en el celular las piezas anchas se apilaban encima del título y se corrigió.

## 2026-11-16 · Lectura: la sección de IA, un solo hilo

**El problema (Felipe).** El layout A+B de Tiza no funcionaba: la mesa de un lado y la conversación del otro se sentían un
tablero con un chat pegado al costado, no un asistente. Y «subí una imagen» como instrucción suelta terminaba de romperlo.

**El nombre.** Tiza se va; la sección se llama **Lectura**, por el botón «Pedir lectura» que a la cátedra le gustó y
que dice exactamente lo que devuelve. Sin personaje ni nombre propio. Para que no choque, la pieza de Método pasa de
«Cómo se arma una lectura» a «Cómo se arma una señal», que es lo que explica. Los links `#tiza`, `#consulta`,
`#asistente` y `#revision` abren Lectura.

**El guion antes del código.** `entregas/entrega_4/guion_seccion_lectura.md`, con bocetos de cada estado. Felipe lo
aprobó con los cuatro puntos propuestos: el cambio de nombre en Método; sacar «Mostrame qué se parece a esto» de las
sugerencias de entrada y poner tres looks de ejemplo; una sola curva grande (la del atributo que más se mueve) y las otras
plegadas; corregir un chip rehace la misma burbuja en vez de sumar un mensaje.

**Cómo quedó.**
- *Un hilo a lo ancho* (760 px), igual en el celular. No hay mesa ni panel fijo; lo único fijo es el campo, al pie.
- *Vacía:* una línea de qué hace, cuatro sugerencias como tarjetas (una quinta, «Leé mi diseño: …», si hay algo armado
  en Diseñar) y tres looks de pasarela para probar sin tener una foto. La imagen aparece recién en el ＋ y en la letra
  chica del pie.
- *Una imagen,* soltada en cualquier vista menos la entrada, se vuelve tu mensaje, grande. La respuesta es una burbuja con
  lo que leyó CLIP (chips con su señal, que se sacan y se suman), la curva que importa, los looks parecidos y la
  devolución: con clave, la escribe el modelo; sin clave, reglas fijas, y lo dice. Mientras lee, la burbuja dice qué
  está haciendo (bajando el modelo, leyendo).
- *Una pregunta* trae su pieza de datos adentro, entre la conclusión y el detalle: el recorrido de una marca en Lyst con
  el corte de Q1-26, el catálogo de Zara, o la foto y la curva de lo que nombra. Sin clave, la pieza igual, con «Para que
  además te lo escriba… activá la respuesta escrita».
- *«Qué se le mandó al modelo»* va en cada respuesta, no en un panel aparte.

**El límite de Groq, medido.** Cada llamada usa unos 6.000 tokens (el prompt v9 solo, ~2.400) y el plan gratis deja
8.000 por minuto: la devolución de una imagen y una pregunta seguidas daban 429. Tres cambios: si Groq pide esperar, la
burbuja muestra la cuenta regresiva y reintenta sola (hasta dos veces); la reserva de salida baja de 1.000 a 700
tokens (la respuesta es un JSON corto); el ranking de marcas viaja sólo cuando la pregunta habla de marcas. El prompt v9
no se tocó. En la demo, la pregunta va antes que la imagen.

**Los cinco estilos de texto se mantienen.** Todo Lectura usa los tokens (48/24/34/17/13). Una regla medida de esa capa
le ganaba en especificidad; las reglas de Lectura van con `#v-lectura`.

**Probado.** `codigo/probar_demo.js` (reescrito para la Entrega 4) hace la demo entera: 8 de 8 pasos con Groq de verdad y
una foto subida, y 8 de 8 sin clave; a 1400 y 393 px, sin errores ni scroll horizontal. Las respuestas reales quedaron en
`datasets/pruebas/asistente_v9_respuestas.md`.

**Verificación sobre el sitio publicado (16/11, tarde).** En incógnito a 1400 y 393 px la app abre en la entrada, sin
errores ni scroll horizontal; la presentación carga sus 12 láminas. La demo entera con Groq y una foto subida, sobre
GitHub Pages: 8 de 8. Sin clave, a 393 px: 8 de 8 (el paso del brief fallaba por la prueba, no por la app: en el
celular El brief ya está a la vista en el menú). Con una clave inválida, la burbuja dice «Groq rechazó la API key.
Revisá que esté completa y sin espacios. Lo medido sigue valiendo.». De paso: un respaldo traía «…(señal), id.»; la
limpieza de ids del texto del modelo ahora también saca ese resto.

**Netlify al día (16/11).** `netlify deploy --prod --dir app` devuelve «Forbidden» (la cuenta es la de Felipe, el sitio no
está pausado ni bloqueado). Lo que sí anda: un deploy de borrador (`npx netlify-cli deploy --dir app`) y publicarlo con
`npx netlify-cli api restoreSiteDeploy --data '{"site_id":"…","deploy_id":"<id del borrador>"}'`. Así se publicó;
https://ciclo-udesa.netlify.app sirve el mismo `app/index.html` que GitHub Pages (más el aviso que agrega Netlify).

## 2026-11-16 · Preguntale a CICLO: el nombre de la sección de IA

**Problema.** «Lectura» no se entendía como un chat: no decía que con eso se conversa.

**Decisión (Felipe).** **Preguntale a CICLO** en el título de la pantalla y **Preguntar** en el menú y la navegación.
Es como se llamaba al principio, dice que es una conversación, lleva la marca y no envejece como «IA». Se descartaron
«Lectura» (no dice conversación) y cualquier nombre con «IA».

**Cómo quedó.** Cambia lo que se ve: el menú, el título, la línea de arranque (que ya no repite el título), el readme,
el racional y las capturas. El id interno sigue siendo `lectura` (`#v-lectura`, `data-v="lectura"`) para no romper los
links compartidos; `#preguntar` también la abre. La etiqueta «Lectura · interpretación» de Retornos es otra cosa (la
lectura escrita de un atributo) y no se toca.

## 2026-11-16 · El making of, rehecho como giros

**Problema (Felipe).** La presentación estaba contada como un informe, no como un making of. Sobraban seis láminas (la
clave atributo × año, «Queríamos ver el futuro», medido e interpretado, «Coincide con afuera», «Nunca ve una fila» y
«Contestar primero»), y las citas elegidas no probaban autoría: la principal era un pedido flojo (las tendencias hasta
2030) que después se matizó.

**Decisión.** Seis láminas: los datos (igual), el system prompt, el prototipo original, «Muy IA», cómo quedó y los
links. Cada una, salvo la primera y la última, es un giro: qué había → qué pasó → cómo quedó, con el antes y el después
enfrentados y el «qué pasó» en el medio, en el formato «yo pedí / Claude hizo».

**Las citas.** Se buscaron en las conversaciones guardadas las veces en que Felipe corrigió al modelo con conocimiento
del oficio. Van tres, textuales: el jean es un material y mom y boyfriend no son cortes (20/10), el jersey es tela de
remera y «si un diseñador no puede decir el nombre en voz alta en un taller y que le entiendan, no va en la interfaz»
(20/10), y «CICLO se va a publicar» (04/11). Quedaron afuera: el color de la señal (es fuerte, pero su giro no entra en
estas cinco láminas), «premium» → high fashion (es de septiembre y no hay cita textual: lo registra este archivo) y el
encaje (la cita textual dice «un tejido real pero no un material base», no lo de la silueta).

**Los antes y los después.** Salen de la app: las versiones guardadas en `diseno/prototipos/versiones_de_la_app/`
(Diseñar del 20/10 con «Jeans» como prenda y mom como corte; un pantalón que abría con «Jersey de algodón»; la entrada del
04/11 con la firma de la materia) y la app de hoy, con el mismo encuadre. Para el prompt, dos respuestas reales a la
misma pregunta y el mismo perfil: la v5 del 27/10 (arranca por lo que falta) y la v7 del 10/11 («Gamuza, la que más
sube.»), con el prompt v9 completo debajo.

**Una precisión.** En «Muy IA», la referencia de Apple no la eligió Iván: mostró una página para descargar la estética
de cualquier marca y Felipe eligió Apple («Decidí la de Apple porque me encanta»). La lámina lo dice así.

**La pirueta, adentro (16/11, noche).** Felipe: el making of tiene que incluir El brief, la pirueta del trabajo. Va como
séptima lámina, antes de los links, con el mismo giro. Antes: «Cómo se arma una lectura» (10/11 a la mañana, la que la
cátedra vio floja) y el juego de cartas que movían los datos (commit `37e964a`), renderizados de esas versiones. Qué
pasó: la devolución de Cristian (no es un juego, no tiene hook), y tres citas de Felipe: «el juego es literal un memo
test, no innovaste nada», «las cartas con gráficos son confusas (…) lo que SÍ hace un diseñador y le divierte: diseñar,
y después enterarse si tuvo buen ojo», y la regla del puntaje, «sube por el lujo y se pone malo por el fast». Después:
el encargo y el veredicto de hoy.

## 2026-11-17 · El recorrido de una marca en Lyst, rehecho

**Devolución (Felipe, en la demo de la Entrega 4).** «¿Cómo está Prada?» sacaba un gráfico ilegible: una línea cortada
sin explicación, el puesto de hoy perdido en la punta derecha y el corte de Q1-26 como una línea punteada más, con la
curva pasando a los dos lados. La prueba que se fijó: Prada, Zara, Miu Miu y Off-White; si alguno no se entiende en
tres segundos, sigue mal.

**Cómo quedó (`lyCabeza()`, `tzLyst()`, `lyFrase()`).**
- *Primero el número.* Arriba, en grande, el puesto de hoy (Q2-26); al lado, más chicos, el de antes del corte (Q4-25)
  y el mejor puesto con la fórmula anterior. Etiquetas chicas en mayúsculas, como pide la dirección nueva.
- *Una frase armada con reglas*, no con el modelo: «Prada está #6 con la fórmula nueva. Con la anterior cerró 2025 #5.
  Su mejor puesto con la fórmula anterior fue #1, tres trimestres (el primero, Q4-22).»
- *El corte es un hueco, no una línea.* Dos paneles: «Fórmula anterior · 2018–2025» y «Nueva». Ninguna línea los une.
- *Los trimestres fuera del ranking* van como puntos en una franja «fuera», debajo del #20. Antes la línea se cortaba
  sin decir por qué; ahora se ve que Off-White se cae del top 20 en Q4-22 y que Miu Miu entra en Q4-21.
- *2018 era top 10*: la franja gris lo dice en el gráfico.
- *Zara no está en Lyst.* Su pieza deja de ser una lista: el catálogo de febrero de 2024 en el mismo lenguaje (228
  prendas, amplio contra ajustado 38 a 5, barras de corte y de material) y la frase lo dice primero.

**Probado.** Las cuatro marcas a 1400 y 393 px, capturas en `diseno/propuestas/marcas_lyst_2026-11-17/`. En el
celular la etiqueta del cierre de 2025 se pisaba con la línea y salió (ya está en la cabecera). El ancho completo llega
con la decisión de diseño de Preguntar (abajo, «Impronta»): el gráfico ya se dibuja a cualquier ancho.

## 2026-11-17 · Método contiene el racional

**Devolución (Cristian, en la Entrega 4).** Preguntó «¿y el racional?» y se entró a Método. El gráfico de arriba («Cómo
se arma una señal») gustó y se queda. Lo de abajo no se seguía: veintiuna filas en un solo acordeón, con títulos raros
(«Reparto de proporciones», «Corte de Q1-26») y lo que usamos mezclado con lo que probamos y no entró. La fila de
Instagram («no existe serie histórica de hashtags») estaba entre las fuentes y por eso parecía que sobraba.

**Cómo quedó.** Debajo del gráfico, un link visible, «Leer el racional completo →» (el `.md` en GitHub, y el PDF), y el
resumen en seis partes numeradas, en el orden del racional:
1. *El problema*: quién decide, con qué decide hoy, y por qué la unidad es el atributo.
2. *La hipótesis*: la frase, lo que está probado (Reddit, p = 0,0013) y lo que no podemos afirmar, con los límites de
   las fuentes (antes, una nota suelta al pie: «Lo que CICLO todavía no puede hacer»).
3. *Lo que usamos*: «Entran al modelo» (pasarela y búsqueda) y «Comprueban, no entran» (Reddit, venta, Lyst con su
   corte de Q1-26 adentro de su fila, Launchmetrics, Wish, el catálogo de Zara con su nombre).
4. *El modelo*: taxonomía, K-means, la validación, el retraso, el cono y las dos piezas de IA.
5. *Lo que probamos y descartamos*: predecir la búsqueda (las cuatro pruebas, antes escondidas en la fila del cono),
   la pasarela que adelanta, 2025–2026, el calzado, **Instagram**, TikTok y Pinterest, la búsqueda contra la venta
   (VISUELLE), los datasets sintéticos y el jurado de diseñadores. Instagram no se borró: es un resultado negativo
   documentado, y ahora está donde se lee como tal.
6. *Las decisiones de diseño*: la etapa como posición, los cinco estilos de texto y cómo leer los colores.
Al final sigue «La entrada: qué cambia cada respuesta». Cada grupo es su propio acordeón. Resumido, no copiado: el
documento largo sigue siendo `entregas/entrega_4/racional.md`, que no se tocó (es lo entregado).

Probado con Playwright a 1400 y 393 px, sin errores ni scroll horizontal.

## 2026-11-17 · Qué modelo contesta y cuántos tokens usó

**Pedido (Felipe).** Que se vea, discreto pero accesible, qué modelo está contestando, por qué API y cuántos tokens
usó la consulta: es información que quien usa la app tiene derecho a ver, y es lo que evalúa la integración de IA.

**Cómo quedó.** Al pie de cada respuesta escrita, en letra chica y gris, al lado de «◇ interpretación»:
«openai/gpt-oss-120b · API de Groq · 6.086 tokens (5.874 entran, 212 salen)». Los números son los que devuelve Groq
en `usage` para esa llamada (si hubo que reintentar por el límite por minuto, cuenta la que contestó), no una
estimación; en el celular queda sólo el total y el detalle va en el `title`. «Qué se le mandó al modelo» sigue debajo,
plegado. La estimación vieja («Unos 4.855 tokens de instrucciones y datos») queda adentro de ese plegado.

**Probado.** Con Playwright a 1400 y 393 px, interceptando la llamada a Groq con una respuesta armada sólo para la
prueba (no se guardó como captura). Falta verlo con una clave real.

## 2026-11-17 · Impronta: tres propuestas para Preguntar

**Devolución (Entrega 4).** El diseño es superficial: todo blanco, poca cosa, sin una identidad propia. La estructura
queda; hay que darle carácter.

**El diagnóstico (Felipe).** De las referencias que pasaron, 032c es la correcta por una razón precisa: su identidad
viene de la escala y el recorte (imagen a sangre, bordes duros, una imagen enorme contra una etiqueta diminuta), no de un
color. Business of Fashion queda afuera (es un diario denso: nos haría más densos, la crítica de la Entrega 3). Dazed,
The Face e i-D quedan afuera por una razón técnica: firman con color fuerte y el nuestro está ocupado (verde, ámbar y
rojo son la señal; el azul es «se puede tocar»). Nuestro blanco no se lee vacío por minimalista: se lee vacío porque
no hay nada que lo llene. Lo que lo llena son nuestros gráficos, lo único que nadie puede copiar.

**Lo que se hizo, antes de construir.** Tres propuestas renderizadas de Preguntale a CICLO a 1400 y 393 px
(`diseno/propuestas/preguntar_2026-11-17/`): A · Portada (el gráfico de Tendencias, a sangre, primero), B · Índice
(cada pregunta sugerida es una banda con su gráfico) y C · Hoja de contacto (todos los atributos con su curva, en una
grilla). Las tres comparten los bordes duros, las etiquetas chicas en mayúsculas y la respuesta sin tarjeta, con el
gráfico de borde a borde. Ninguna otra pantalla se tocó hasta que Felipe elija.

**Una regla que cambia.** El 27/10 se fijó «sin etiquetas en mayúsculas con espaciado» (la capa Apple). La dirección
nueva las pide; si se elige una de las tres, esa regla se reemplaza.

## 2026-11-17 · Impronta: queda la A, «Portada», para toda la app

**La decisión (Felipe delegó: «decidí vos cuál queda mejor para todo»).** Queda **A · Portada**. Es la única de las tres
que cumple al pie de la letra la regla de la devolución: los gráficos de Tendencias «se agrandan y se reubican, pero no
se rediseñan». La C (hoja de contacto) era la más 032c, pero inventaba un formato nuevo, las curvas chicas; la B
mezclaba gráficos de tres familias y en el celular era la más larga.

**Su contra, resuelta.** La A repetía el arranque de Tendencias. Se resuelve con que cada pantalla abra el mismo gráfico
en la lectura que le corresponde: Tendencias y Preguntar en «Qué sube y qué baja», **El ciclo en «Lo que vuelve»** (de
eso trata la pantalla) y la entrada en la primera, sin controles, debajo de las preguntas.

**Cómo está hecho.** Es un solo nodo (`#terreno`) que `tvMontar(v)` muda a la pantalla que se ve (`TV_HOST`: Tendencias,
Preguntar, El ciclo, la entrada); no hay dos copias del gráfico ni dos relojes. Fuera de Tendencias lleva `.tvsangre`: sin
tarjeta, a todo el ancho, el título como etiqueta chica en mayúsculas y las cinco lecturas como pestañas de texto. En
Preguntar, tocar una curva pregunta por ella («¿Cómo está jeans baggy?») en vez de abrir El ciclo; en la entrada no se
toca. Al empezar una conversación el gráfico se va, y vuelve con «Nueva conversación».

**La capa 032c** (la última del CSS). En Preguntar, la entrada y El ciclo: fondo blanco, cero esquinas redondeadas,
cero sombras, el título de la pantalla como etiqueta chica arriba con un filete negro, las preguntas sugeridas como un
índice numerado con filetes, la barra de escribir a todo el ancho y la respuesta sin tarjeta: el texto en una columna de
760 px y el gráfico de borde a borde (el recorrido de una marca en Lyst incluido, que era el punto 3.2). La regla del
27/10 «sin etiquetas en mayúsculas» queda reemplazada en esas pantallas. El color no se tocó: la señal, el azul de lo
que se toca y los tonos de los gráficos son los mismos.

**Lo que falta.** Tendencias, Diseñar, la ficha y Método todavía tienen el lenguaje del 27/10; se pasan cuando Felipe vea
estas tres en la app. Las capturas del readme (`codigo/capturar_pantallas_de_la_app.js`) no se regeneraron.

Probado con Playwright a 1400 y 393 px: las tres pantallas sin errores ni scroll horizontal; tocar una curva pregunta; la
demo entera (`codigo/probar_demo.js`) 8 de 8 a los dos anchos, sin clave.

## 2026-11-17 · La A, aplicada y descartada el mismo día

**Devolución (Felipe, al verla en la app).** «No me gustó para nada: los gráficos repetidos en las primeras preguntas y
la parte de Preguntar también malísima, antes era mejor. ¿Y la identidad propia dónde está?»

**Qué falló.** Llenar el blanco con el mismo gráfico en cada pantalla no es identidad: es repetición. En la entrada, el
gráfico de Tendencias debajo de las preguntas no decía nada que sirviera para contestarlas; en Preguntar, el índice con
filetes y la barra a todo el ancho le sacaron la calidez de conversación que tenía el hilo. Se tomó de 032c lo más fácil
de copiar (mayúsculas chicas, bordes duros) y no lo que lo hace propio. Y la elección se hizo sin que Felipe la viera en
la app antes de publicar.

**Qué se hizo.** Se revirtió el commit `cf7b852` entero: la entrada, Preguntar y El ciclo vuelven a como estaban. Quedan
el recorrido de Lyst rehecho (dentro de la burbuja), Método con el racional y el modelo y los tokens al pie. La próxima
propuesta de identidad se muestra renderizada antes de tocar la app.

## 2026-11-17 · «Método» pasa a llamarse «Acerca de»

**Pedido (Felipe).** Que la sección no diga «Método» sino «Acerca de», como la página de cualquier sitio que cuenta
qué es y cómo está hecho. Desde hoy contiene el racional resumido, así que el nombre nuevo le queda mejor: no es sólo el
método, es qué es CICLO, de dónde salen los datos y cómo se hizo.

**Cómo quedó.** En «Más» (y en el menú del celular): «Acerca de · Qué es CICLO, de dónde salen los datos y cómo se
hizo · El racional, resumido». El título de la página pasa de «Qué está medido y qué está interpretado» a «Acerca de
CICLO»; esa regla sigue en el párrafo de abajo. El id interno sigue siendo `racional` (`#racional`), para no romper
links. El readme lo nombra así; el racional entregado no se tocó.

## 2026-11-17 · La letra de la moda: Bodoni Moda

**La decisión (Felipe delegó: «elegí vos la que más vibe de moda da»).** Bodoni Moda, entre las tres renderizadas
(`diseno/propuestas/letra_2026-11-17/`). Es la Didone de Vogue y Harper's Bazaar: la única de las tres que se lee como
moda sin explicarla. Cormorant era más suave y menos de revista; Archivo expandida, más moderna pero menos de ropa. Sin
el fondo papel: los botones redondeados y los colores quedan como le gustan a Felipe; el papel queda renderizado por si
se quiere sumar.

**Dónde va.** Títulos de cada pantalla, la pregunta de cada paso de Diseñar, las opciones de la entrada, los nombres de
las tarjetas, los números que deciden (los años de El ciclo, los puestos de Lyst, la frase de «Lo que vuelve»), el
logotipo y el crédito de las fotos, en cursiva. **Dónde no:** el texto corrido, los botones, las etiquetas y los números
chicos de los gráficos, que en una Didone de alto contraste se pierden.

**El logotipo.** «CICLO» en Bodoni y un aro de cinco puntos, las cinco etapas, con el último lleno. Va en el HTML del
botón de inicio, no se arma con JS.

Ya se cargaba Bodoni Moda desde Google Fonts (de la capa editorial del 20/10) y no se usaba: no suma ninguna dependencia.
Probado con Playwright a 1400 y 393 px en la entrada, Tendencias, la ficha, Diseñar, El ciclo, Preguntar, El brief y
Acerca de, sin errores ni scroll horizontal; la demo entera 8 de 8 a los dos anchos.

## 2026-11-17 · Reddit de hombres: r/malefashionadvice, como serie aparte

**Devolución (Cristian, Entrega 4).** «¿Y la info de hombres?». Toda la capa de redes medía r/femalefashionadvice y en
ningún lado decía que es conversación de moda femenina.

**Qué se hizo.** Se bajó r/malefashionadvice entero por Arctic Shift con el mismo script (`bajar_titulos_reddit.py`,
que ahora recibe el subreddit): 581.184 posts de 2012–2025 y 15.810 de 2026 hasta el 08/10. El total de 2026 coincide
exacto con el conteo oficial de Arctic Shift. Se contó con `contar_terminos_reddit.py` y se armó con la misma regla
que la serie de mujeres (`armar_reddit_hombres.py`: proporción del año, media centrada de 3 años, 100 = su máximo).
- *Entra con volumen.* Hay más posts que en el de mujeres (1.353 contra 205 en una semana de 2014). Entran 12 términos
  con 100 posts o más; corset, crop top, kimono, leopard, polka dot y otros casi no aparecen ahí.
- *«lace» queda afuera:* en el foro de hombres nombra los cordones («laces», «shoelaces»), no el encaje (7.931
  coincidencias). **Un aviso:** la serie de mujeres cuenta con la misma regla de substring, así que su «lace» puede
  incluir «necklace»; no se pudo revisar porque los títulos crudos no están guardados.
- *Lo que se ve:* en El ciclo y en la ficha, una curva más, «Reddit hombres», al lado de «Reddit mujeres» (que antes
  se llamaba sólo «Reddit»), y su año de pico en «Cuándo tocó techo cada capa». Los jeans skinny pican en 2012 entre
  mujeres y en 2017 entre hombres; los baggy y el buzo, en 2025 en los dos.
- *En Acerca de:* la fila de redes dice las dos comunidades, qué mide la capa (dos foros de consejos en inglés, mayoría
  de Estados Unidos) y qué queda afuera; la hipótesis aclara que la validación se hizo sólo con la de mujeres. El pie
  de la app nombra los dos subreddits.

**Lo que no se hizo.** La serie de hombres no entra al K-means ni a la validación; repetir la prueba preregistrada con
ella es el siguiente paso posible. Probado con Playwright a 1400 y 393 px (jeans skinny y buzo), sin errores.

## 2026-11-17 · De dónde sale cada número, al pasar por él

**Pedido (Felipe, tras la Entrega 4).** Que cada número pueda decir de dónde sale sin ensuciar la pantalla: al pasar
el mouse en la compu, o al tocarlo en el celular, la fuente, el período y la cantidad de observaciones. Nada fijo y en
todos los números medidos, no en algunos.

**Cómo está hecho.** Cada número medido lleva `data-src="clave|observaciones"`; un solo manejador para toda la app
muestra el `#tip` que ya existía, con tres renglones: la fuente, el período y la regla, y las observaciones. Las claves
están en `FUENTES`: búsqueda mundial (`g`), ganó o perdió 2022→2024 (`t`), Vogue Runway (`v`), Lyst (`l`), Reddit de
mujeres (`r`) y de hombres (`h`), el catálogo de Zara (`z`), el K-means (`k`), la búsqueda de Argentina (`a`) y el
cono (`c`). Cuando el número tiene sus propias observaciones, van en lugar de las generales («Prada: 32 de 34
trimestres en el ranking», ««skinny jeans»: 1165 posts que lo nombran»). En la compu sólo cambia el cursor y aparece
un subrayado punteado al pasar; en el celular, el primer toque muestra la fuente y no dispara lo de abajo (abrir un
recorrido, por ejemplo), y el segundo sí.

**Dónde.** Tendencias (las cinco lecturas), la decisión de El recorrido (afuera, búsqueda local, tu ventana), las
tarjetas de El ciclo, «Cuándo tocó techo cada capa», las etiquetas del final de las curvas (dicen que son el cono, no
un dato), Retornos, las opciones de Diseñar, y en Preguntar las curvas, las fotos con sus puntos, Lyst y Zara. Lo
interpretado (lo que lee CLIP, lo que escribe el modelo) no lleva fuente medida: ya tiene su marca ◇.

Probado con Playwright a 1400 px con mouse y a 393 px con toque, en nueve lugares; la demo entera 8 de 8 a los dos
anchos.

## 2026-11-17 · La entrada, partida en dos

**Devolución (Felipe, por tercera vez).** Las tres preguntas eran tres cajitas blancas en el medio de una pantalla
blanca: superficial y sin relleno. Esta vez con una estructura concreta: la pantalla partida en dos con borde duro, la
pregunta en una mitad y un gráfico nuestro a sangre en la otra, que cambie en cada paso; en el celular, el gráfico
arriba y la pregunta abajo. «Si al terminar sigue siendo mayoritariamente blanco vacío, está mal.»

**Cómo quedó.**
- *Dos columnas iguales a todo el ancho* (`#v-perfil` en grilla), separadas por un filete negro de 1 px. A la
  izquierda, sobre el gris de la app, el paso («01 / 03»), la pregunta en Bodoni y las opciones en una columna (en el
  tercer paso, dos por fila); a la derecha, el gráfico sobre blanco, pegado al borde de arriba, al de la derecha y al de
  abajo, sin tarjeta, sin esquinas y sin sombra.
- *Un gráfico por paso*, de los de Tendencias y con su animación: 1 · «Lo que más gana terreno» (las curvas se
  dibujan), 2 · «Cuándo picó cada uno» (los puntos viajan hasta su año), 3 · «Lo que vuelve» (el floral y sus dos picos,
  dicho en una frase). Al pie de cada uno, qué es y de dónde sale, con «● medido». No se tocan: `gateGraf()` los pide al
  alto de la columna (`moviPanel`, `tvPicos` y `tvVuelve` aceptan ahora un alto opcional; en Tendencias siguen igual).
- *En el celular* se apila: el gráfico arriba a todo el ancho (380 px de alto), un filete, y la pregunta abajo, con las
  opciones en una columna.
- Los botones siguen redondeados (no se volvió a los cuadrados del 17/11 a la mañana) y el logo no se tocó.

Probado con Playwright a 1400 y 393 px, los tres pasos, sin errores ni scroll horizontal. Capturas en
`diseno/entrada_2026-11-17/`.

## 2026-11-17 · Acerca de, reorganizada entera

**Devolución (Felipe).** Era un choclo: mezclaba texto corrido y acordeones sin criterio, no empezaba por lo más
importante y estaba llena de cosas que no usamos. Si Cristian entraba y empezaba a leer, la impresión era de desorden.

**Qué cambió.**
- *Fuera lo descartado.* Instagram, TikTok, Pinterest, los datasets sintéticos, VISUELLE, Wish y el jurado ya no
  aparecen en la app. No se borraron: pasan al racional, en «Los datos y su trazabilidad», como **fuentes evaluadas y
  descartadas**, con qué se probó y por qué no entró (PDF regenerado). La ayuda del gráfico de demostración de la ficha
  tampoco las nombra.
- *El orden, de más a menos importante:* qué es CICLO en una frase (debajo del título), 1 · Cómo se arma una señal (el
  gráfico animado, igual), 2 · Los datos, 3 · El modelo, 4 · La hipótesis y sus límites, 5 · Las decisiones de diseño,
  6 · El racional completo (el link, al .md y al PDF).
- *Un solo patrón.* Cada sección es un título numerado, un párrafo corto o un dibujo, y, si tiene más, un «Ver más»
  idéntico en todas (la misma píldora, el mismo despliegue en párrafos). No quedan acordeones de filas ni tablas sueltas;
  las tablas de la entrada («qué cambia cada respuesta») quedaron adentro del «Ver más» del modelo.
- *Dibujos, no tablas.* **Los datos**: las dos fuentes que entran al modelo (Vogue Runway, Google Trends) con flecha llena
  hacia la clave, **atributo × año** (en Bodoni, con el ejemplo de los jeans amplios), y las que comprueban (Reddit,
  Google Shopping y Amazon, H&M) con flecha y borde punteados; abajo, «con otra clave», Lyst (marca × trimestre) y el
  catálogo de Zara (un solo mes). **El modelo**: tres columnas, entra → se calcula → sale, una fila por camino
  (pasarela y búsqueda → K-means → la etapa; tu perfil → la regla → la señal; la historia → el cono), y aparte,
  punteado, lo interpretado (una foto → CLIP; una pregunta → el modelo de lenguaje). En el celular, cada fila se apila
  con flechas hacia abajo y cada caja dice si entra, se calcula o sale.
- Cajas y «Ver más» redondeados, como el resto de la app.

Probado con Playwright a 1400 y 393 px, sin errores ni scroll horizontal; la demo entera 8 de 8 a los dos anchos.
Capturas en `diseno/acerca_de_2026-11-17/`.

## 2026-11-17 · Los cinco estilos, de vuelta, y sin cursiva

**Devolución (Felipe).** La tipografía gusta, pero hay combinaciones que no se leen, sobre todo negrita con cursiva; y
hay que volver a los cinco estilos acordados.

**Qué se encontró (medido en el navegador, pantalla por pantalla, a 1400 y 393 px).** No había ninguna regla con negrita
y cursiva juntas, pero sí cursiva falsa: la Bodoni Moda se carga sin su itálica, así que en los créditos de foto y en
«sin imagen» de Diseñar el navegador la inclinaba a la fuerza y se veía gruesa y borrosa. Y fuera de los gráficos había
unas 25 combinaciones de letra, tamaño y peso.

**Cómo quedó.** Una capa final, «los cinco estilos»: Título 48, Subtítulo 24 y Dato 34 en Bodoni Moda 500; Cuerpo 17 y
Etiqueta 13 en la letra del sistema, regular. Ninguna cursiva en la app. La señal grande de la ficha («▲ Entrar») y el
puesto de Lyst pasan a Dato; la entrada y El brief bajan a 48; los créditos, las etiquetas, el pie y la tarjeta de la
fuente pasan a Etiqueta. Quedan afuera de la regla sólo el logotipo, los íconos de los botones y el texto adentro de los
gráficos. Medido de nuevo: cinco estilos y cero negrita con cursiva.

**De paso.** En la ficha, en el celular, el gráfico se dibujaba a 640 px y se achicaba (las etiquetas salían diminutas y
cortadas); ahora se dibuja al ancho de la pantalla, y las dos de Reddit dicen «Mujeres» y «Hombres». En el celular, además, las
etiquetas «… desde 2012» no se escriben (la leyenda de arriba ya dice qué es cada capa y la línea vertical marca dónde
empieza): se pisaban con «tu ventana».

## 2026-11-17 · La entrada: fotos de pasarela en vez de un gráfico

**Devolución (Felipe).** El gráfico de la entrada no va, y no por cómo está hecho sino por cómo está elegido: es el mismo
gráfico en los tres pasos y después otra vez en Tendencias, cuatro pantallas seguidas con lo mismo. La referencia es i-D
y Vogue Runway: fotografía enorme ocupando todo, imágenes en movimiento, letra fina encima y casi nada de interfaz.

**Qué se miró.** i-D: una foto a sangre y un título fino al lado, sin nada más. Vogue Runway: los looks en fila, de borde
a borde, con el nombre de la casa en letra liviana. Se mostraron dos propuestas renderizadas a 1400 y 393 px en una copia
(A, una fila de looks arriba y la pregunta abajo; B, las fotos en toda la pantalla y la pregunta encima). Felipe eligió
la B. Capturas de las dos en `diseno/propuestas/entrada_banda_2026-11-17/`.

**Cómo quedó.** Una banda de fotos de pasarela que corre sola, a sangre y sin esquinas, en toda la pantalla; la pregunta
encima, en blanco, en Bodoni 400 con el corte óptico de display (filetes finos), y las opciones en pills de borde fino.
Cada foto lleva «Casa · Temporada año» y abajo dice «Fotos: Vogue Runway». En el celular, las fotos arriba (64 % de la
pantalla) y la pregunta abajo, sobre blanco. Con «reducir movimiento» la banda queda quieta.

**Las fotos responden a lo que se contesta, y lo dicen.** Paso 1, pasarelas variadas 2021–2023. Elegido el público,
looks de mujer, de hombre o casas que desfilan sin género. Elegido el vínculo, casas con escala (lujo, contemporary y
fast fashion mezcladas) o diseño independiente, del público elegido. En el paso 3, pasar el mouse (o el teclado) por una
escala cambia la banda a esas casas y las nombra. Una línea al pie dice qué se está mostrando.

**De dónde salen.** Del corpus de Vogue Runway que ya usamos (14.000 looks con casa, temporada y año), enlazadas como
siempre, sin bajar nada nuevo y sin video. Por casa, la foto más reciente, a partir de listas de casas por escala.
El corpus no dice si un look es de mujer o de hombre: se armó una dirección CLIP desde los looks cuyo archivo dice
«menswear» contra los que dicen «ready-to-wear», y se usan sólo los extremos. Se revisaron a ojo las 179 fotos que
puede mostrar la banda y salieron siete (borrosas, láminas de lookbook, una de mujer que caía en hombre).
Script: `codigo/armar_fotos_entrada.js` → `datasets_procesados/entrada_fotos.json` → `const GATE_FOTOS`.

**Límites, dichos.** Las fotos llegan hasta 2023, el techo del corpus. Fast fashion casi no desfila: sólo H&M Studio,
Topshop Unique y Gap, con desfiles de 2010 a 2021; Zara no está.

Probado con Playwright a 1400 y 393 px (en el celular, tocando, no con mouse), sin errores; la demo entera 8 de 8.
Capturas en `diseno/entrada_fotos_2026-11-17/`.

## 2026-11-17 · La letra: fina y derecha

**Devolución (Felipe).** Lo que gusta de Vogue Runway, Saint Laurent y Celine es una letra derecha, fina y liviana; la
nuestra tira a gorda. Los display en peso liviano, grandes y con tracking ajustado, nunca en negrita; negrita y cursiva
nunca juntas; cinco estilos.

**Medido antes (en el navegador, once pantallas, a 1400 y 393 px).** Ninguna negrita con cursiva (la cursiva ya había
salido). Pero Título, Subtítulo y Dato iban en Bodoni 500; la entrada nueva usaba un sexto tamaño (90 px); el pie de
las fotos, 12 px; y quedaban dos pesos gruesos sueltos: la flecha de enviar en Preguntar (600) y los íconos ▲▼ de la
señal (500).

**Cómo quedó.** Una capa última, «fina y derecha»: Título 64 px (40 en el celular) en Bodoni 400 con el corte óptico de
display (`opsz` 96: filetes finos) y tracking −0,022 em; Subtítulo 24 y Dato 34 en Bodoni 400; Cuerpo 17 y Etiqueta 13
en la letra del sistema, 400. La entrada usa el mismo Título y el pie de las fotos pasa a Etiqueta. Ningún peso arriba
de 400 fuera del logotipo, que no se toca. Medido de nuevo: cinco estilos (más el logotipo y los íconos), cero negritas,
cero cursivas.

**De paso.** En el celular, la entrada nueva quedaba visible debajo de las demás pantallas: su `display:flex!important`
le ganaba al atributo `hidden`. Corregido.

Demo 8 de 8 a 1400 y 393 px. Capturas en `diseno/letra_fina_2026-11-17/`.

## 2026-11-17 · Las capas: tres o más, y la fuente sobre la curva

**Devolución (Felipe).** En El ciclo hay atributos con sólo Google Trends, y el gráfico queda con una línea sola en un
dibujo pensado para tres: parece que los datos son flojos. Regla: el gráfico de capas sólo con tres capas o más. Y la
procedencia está bien en contenido pero es aburrida en forma (cuadraditos, estático): que se explore sobre el dato.

**Lo que había (contado en el navegador con `recSeries`).** De los 65 atributos de El ciclo, 49 tienen una sola capa
(búsqueda), 3 tienen dos (jeans rectos y capa: pasarela y búsqueda; corset: búsqueda y Reddit mujeres), 6 tienen tres y
7 tienen cuatro.

**Cómo quedó.**
- Con tres capas o más, el gráfico de siempre. Con una o dos, `capaFranjas()`: una franja por capa, cada una con su área
  0–100, el punto de su pico, «pico AAAA · AAAA: N de 100» y la fuente al pie. Sin la escala posible ni la ventana, que
  comparan capas. En El ciclo y en la ficha; el texto lo dice («el gráfico de capas aparece cuando hay tres o más»).
- La procedencia sobre la curva: cada capa se dibuja en su grupo; al pasar el mouse cerca de una curva (a menos de 22 px)
  esa capa se destaca, las demás se apagan, y la tarjeta dice la fuente, el término, el período, las observaciones y el
  valor de ese año (medido, dudoso o mediana de la historia). En el celular, tocando; la tarjeta sale debajo del dedo y
  se va al tocar afuera. Lejos de las curvas, la tarjeta de siempre con todas las capas de ese año.
- La leyenda deja de ser una fila de cajas con la fuente escrita: queda la línea y el nombre; pasar por ella destaca la
  capa y tocarla la aísla, como antes.
- Reddit trae sus propias observaciones (posts que nombran el término, sobre el total del subreddit).

**Un error que se corrigió antes de publicar.** La primera versión decía que la pasarela salía de «14.000 looks»: esos
son la muestra de CLIP. La serie de cada atributo sale de las etiquetas de Vogue sobre 902.566 looks, como ya decía
`FUENTES`.

Demo 8 de 8 a 1400 y 393 px. Capturas en `diseno/capas_2026-11-17/` (`_toca`: con la capa destacada).

## 2026-11-17 · El brief: de 6 encargos a 15 casas

**Devolución (Felipe).** Decía «6 briefs, 3 casas» con Prada, COS y Zara: poco, se agota en dos partidas. Ampliar con
las marcas del índice de Lyst, repartidas entre lujo, contemporary y fast fashion, diez o doce casas como mínimo, cada
una con su foto de pasarela.

**Lo que había.** Seis encargos de seis casas (Chanel, Loewe y Prada en lujo; COS; Zara y H&M), y el menú decía «6
briefs · 3 casas».

**Cómo quedó.** Quince casas, una por encargo:
- Lujo (7): Chanel, Loewe, Prada, y suman Miu Miu (falda), Bottega Veneta (vestido), Saint Laurent (abrigo) y The Row
  (pantalón).
- Contemporary (5): COS, y suman Acne Studios (abrigo), Totême (pantalón), Coach (vestido) y Massimo Dutti (falda).
- Fast fashion (3): Zara, H&M y Mango.
Todas las casas nuevas salvo Mango están en el índice de Lyst. El índice no tiene ninguna fast fashion, así que Mango
entra de afuera para que la escala no quede con dos. Cada casa que desfila lleva una foto suya del corpus de Vogue Runway,
elegida a ojo para que muestre la prenda del encargo (hojas de contacto de 10 a 20 looks por casa). Las que no desfilan
(Massimo Dutti y Mango, como ya Zara, H&M y COS) llevan una foto de referencia de una casa de lujo y lo dicen: «baja a la
calle lo que mostró Prada». La foto de Bottega Veneta se cambió porque era la misma que ya usaba H&M como referencia. El
menú dice «15 casas, del lujo al fast fashion». Totême sólo tiene un look en el corpus, de 2017.

Demo 8 de 8. Capturas en `diseno/brief_casas_2026-11-17/`.

## 2026-11-17 · Completar las capas: Reddit sí, Vogue todavía no

**Pedido (Felipe).** Listar los atributos con una sola capa y ver cuáles se completan con Reddit (por Arctic Shift, con
el pipeline que ya está) y qué haría falta para llevar Vogue Runway hasta 2026, avisando antes de empezar.

**Reddit, hecho.** Los títulos de r/malefashionadvice ya estaban bajados (17/11); los de r/femalefashionadvice no: los
25 términos de septiembre se habían bajado término por término. Se bajaron todos (2012–2025, 177.668 posts; 0,5 % menos
que los 178.519 de septiembre, por posts borrados) y se contaron 52 términos, uno por atributo, como palabra entera con
plural («tee» no cuenta «between»). Misma regla que RDS y RDH: proporción del año, media centrada de 3 años, 100 = su
máximo, y sólo términos con 100 posts o más en ese subreddit. Entran 25 en mujeres y 28 en hombres; quedan afuera, por
pocos posts, los vestidos slip, camisero, cruzado y evasé, bouclé, popelina, neoprene, gasa, tul, organza, volados,
tachas, cut-outs, flecos y tie-dye. Las series tienen sentido sin mirarlas contra nada: la falda maxi pica en 2012–13,
el romper en 2015, la campera bomber en 2016 y el lino y los mocasines están en su máximo ahora.

| capas | antes | ahora |
|---|---|---|
| 4 | 7 | 8 |
| 3 | 6 | 23 |
| 2 | 3 | 19 |
| 1 (sólo búsqueda) | 49 | 15 |

Con la regla de las tres capas, el gráfico de capas pasa de 16 atributos a 31. Reddit sigue fuera del modelo: comprueba,
no decide. Script: `codigo/armar_reddit_terminos_nuevos.py`.

**r/malefashionadvice.** Ya estaba sumado y declarado desde la mañana del 17/11 (serie «Reddit hombres», `RDH`), en la
ficha, El ciclo, Acerca de y la fuente de cada número. Con esto, además, cubre 28 atributos más.

**Vogue Runway, sin empezar (lo que haría falta).** Nuestro corpus (traopia/vogue-runway en Hugging Face) se raspó el
31/03/2023: no hay nada después y sus copias son idénticas. Lo único más nuevo es tonyassi/vogue933k-embedding (933.328
looks, 1990–2025, con link a cada foto), pero sus vectores son de otro modelo (ViT de Google, no CLIP), así que no sirven
para nuestro método. Llevarlo a 2025 sería: bajar las columnas de link, casa y temporada; tomar 1.000 looks por año de
2024 y 2025, como el resto del corpus; bajar esas 2.000 fotos sólo para calcular su vector CLIP ViT-B/32 (hay que
instalar torch y open_clip, ~1–2 GB); y rehacer las series de pasarela. Es un día de trabajo, pero cambia el K-means
(que hoy usa la pasarela hasta 2023), el cono y lo que dice el racional. 2026 no existe en ningún dataset y Vogue Runway
ahora es sólo para suscriptores. Con el mismo trabajo (CLIP instalado) se podría sumar la pasarela a atributos que hoy no
la tienen, sin cambiar de corpus.

**Corrección.** El commit 89da066 dice «38 atributos más»: son 36 (34 que sólo tenían búsqueda, más jeans rectos y capa, que suman Reddit hombres).

## 2026-11-17 · Acerca de: cada sección se abre

**Devolución (Felipe).** La reorganización quedó mejor y el diagrama de qué entra al modelo está muy bien; falta
profundidad: que la hipótesis, los datos, el modelo y las decisiones de diseño sean clickeables y desplieguen su texto
completo, con el mismo patrón en todas, sin mezclar secciones abiertas con cerradas.

**Lo que había.** Seis secciones con tres patrones: la primera abierta (el recorrido de siete pasos), cuatro con un
adelanto y un «Ver más» abajo, y la última sólo un link.

**Cómo quedó.** Un solo patrón en las seis. El título es un botón (número, título en Subtítulo y una pill «Abrir» que
pasa a «Cerrar» y se llena de azul); abajo, siempre a la vista, el adelanto: un párrafo o el diagrama (los datos y el
modelo); al abrir, el texto completo, que es lo que antes estaba en «Ver más». Todas arrancan cerradas, también «Cómo se
arma una señal», que dibuja su recorrido al abrirse. «El racional completo» suma qué tiene el documento y los dos links.
Con teclado, cada título se abre con Enter.

Demo 8 de 8 a 1400 y 393 px. Capturas en `diseno/acerca_abrir_2026-11-17/` (cerrada, la hipótesis abierta y la señal
abierta).

## 2026-11-17 · La vibe de la entrada, en toda la web

**Devolución (Felipe).** «Me encanta ahora lo de las preguntas; quiero lo mismo cuando entres a Tendencias, Diseñar, El
ciclo, Preguntar… que esa sea la vibe de toda la web. Ahora sí estamos más cerca de lo que buscaba y de las refes.»

**Dos propuestas, renderizadas en una copia** (`diseno/propuestas/vibe_2026-11-17/`): A, «Portada», cada sección abre con
la banda de fotos a pantalla completa y el título encima, como la entrada; B, «Pasarela», el título grande sobre blanco y
una fila de looks a sangre debajo, y las tarjetas como fotos de borde a borde. La recomendación fue B (A repetía la
entrada cuatro veces seguidas, el mismo problema que tenía el gráfico). Felipe eligió B.

**Cómo quedó.** Una capa última, «la vibe de la entrada»:
- Fondo blanco en toda la web (antes, gris #f5f5f7).
- Títulos a la izquierda, sobre el borde del contenido, con todo lo que los acompaña (el perfil, «Volver», el botón de
  diseñar, la tarjeta del brief); antes iban centrados.
- Debajo del título de Tendencias, El ciclo, Diseñar, Preguntar, Retornos y Acerca de, una fila de looks de Vogue
  Runway a sangre (46 % de la pantalla; 52 % en el celular) que corre sola. En Tendencias, El ciclo y Diseñar son las fotos
  de cada atributo (las de `FOTO_ATR`, ya elegidas a ojo) con su nombre en Bodoni; en Preguntar, Retornos y Acerca de,
  las pasarelas de la entrada. Cada foto con «Casa · Temporada año». Es decorativa: las mismas fotos ya están, con su
  fuente, en cada pantalla. El brief y la ficha no llevan fila: ya abren con su foto o su gráfico.
- Las tarjetas de Tendencias pierden la caja blanca y las esquinas: foto alta 3:4, de borde a borde con 2 px entre una y
  otra, y debajo el nombre, la pista y la señal.
- Diseñar muestra su título («Diseñar»), que estaba oculto y dejaba un blanco arriba.

Demo 8 de 8 a 1400 y 393 px. Capturas en `diseno/vibe_2026-11-17/`.

## 2026-11-18 · La pasarela de 2022–2023 estaba mal medida: corregida con CLIP, y el K-means recalculado

**Pedido (Felipe).** Llevar Vogue Runway hasta 2026. Al encararlo apareció algo peor que la falta de años.

**Lo que se encontró.** La cobertura de etiquetas del dataset de Vogue (traopia), medida por año: 99,9 % hasta 2020,
97,8 % en 2021, **75,8 % en 2022 y 47,8 % en 2023**; por temporada, Fall 2023 tiene 0 % y Pre-Fall 2023, 2,7 %. Vogue
dejó de etiquetar los looks nuevos. La serie de pasarela (`REC[].v`) es la proporción de looks del año con la etiqueta,
dividida por *todos* los looks del año (se reprodujo con error medio menor a 0,2 puntos en 9 de 11 series). En 2022–2023
todas las curvas caían juntas por falta de etiquetas: el trench pasaba de 100 a 20, la capa a 22. Y eso entraba al
K-means como momento negativo de la pasarela.

**Primera idea, descartada.** Dividir sólo por los looks etiquetados. No alcanza: lo etiquetado de 2023 es casi sólo
Spring y Resort, así que abrigos, trench y cuero (de otoño) quedaban subrepresentados.

**Cómo se corrigió.** El dataset trae el vector CLIP (ViT-B/32) de cada uno de sus 1,28 M looks. Por atributo, una
regresión logística sobre ese vector, entrenada con las etiquetas de 2010–2021 (cuando Vogue etiquetaba todo; todos los
positivos y 80.000 negativos con peso), estima la proporción de cada año como la probabilidad media de todos los looks
de colección, también los no etiquetados. Validación en 2010–2021, contra la proporción de las etiquetas: correlación
de 0,84 a 0,99 según el atributo. La serie queda: etiquetas hasta 2021 y CLIP en 2022–2023, ajustado a la escala de las
etiquetas con 2016–2021. En los gráficos ese tramo va punteado y la tarjeta de la fuente dice «leído con CLIP (Vogue dejó
de etiquetar)». Con la pasarela corregida, el trench en 2023 queda en 68, la capa en 59 y el denim en 93.

**El K-means, recalculado (con el visto bueno de Felipe).** Nivel y momento de pasarela con las mismas ventanas de antes
(media 2022–23 sobre el máximo; media 2021–23 sobre media 2018–20), también para las cuatro filas que no tienen serie en
El ciclo (cuadros: Plaid + Tartan; piel: Fur; blazer oversize: Blazer; Y2K: Miniskirt, que reproducen los valores
guardados). Estandarización y centroides recalculados con el código de la app. Cambian 15 de las 17 etapas:
- En ascenso: Y2K, y ahora jeans amplios y cargo (antes en pico).
- En pico: jeans medios y ajustados, buzo, floral, kimono, capa, trench y blazer (antes saturados) y piel (antes en retorno).
- Saturada: lunares, cuero, animal print, encaje y cuadros (antes en retorno).
- En retorno: ninguno.
Silhouette con k=4: 0,31 (antes 0,32).

**Un ajuste a cómo se nombran los grupos.** Con los datos nuevos, jeans amplios y cargo (pasarela y búsqueda subiendo)
salían «Emergente», porque la regla no repetía nombres y «En ascenso» ya la tenía Y2K; «emergente» quiere decir lo
contrario (la pasarela adelante y el público todavía no). La regla ahora deja que un grupo comparta la etapa más cercana
cuando la que le toca queda a más de 1,5 veces esa distancia (con 2 veces no alcanzaba: 9,7 contra 2 × 4,9).

**La validación, rehecha.** Reddit (misma prueba que el preregistro, con las etapas nuevas; no preregistrada): los tres
en ascenso son los tres que más crecen, η² = 0,83, p = 0,0025; la prueba preregistrada, con las etapas de antes, había
dado p = 0,0013 y se deja como está. Compra: Google Shopping, mediana +95 % en ascenso, +53 % en pico, +24 % saturada;
Amazon, +51 %, +48 %, +25 %. Se actualizaron El modelo, Acerca de, el readme, el racional (y su PDF) y `hipotesis.md`.

**2024–2025, todavía no.** El único dataset con looks de 2024–2025 (tonyassi/vogue933k-embedding, 933.328 looks hasta
Fall 2025) trae vectores de otro modelo, así que se bajan las fotos de una muestra sólo para calcular su vector CLIP (el
de open_clip ViT-B-32-quickgelu da coseno 0,988 con el del dataset). Con 3.000 looks por año, el intervalo de 90 % de la
mayoría de los atributos abarca entre 30 y 90 puntos del índice: no se puede publicar. Quedó corriendo una muestra de
17.000 looks por año de 2024–2025 (y 7.000 de 2022–2023, para el empalme); se publica cuando termine y pase el control.
2026 no está en ningún dataset.

Scripts en `codigo/pasarela_clip/` (con su README); resultados en `datasets_procesados/pasarela_clip/`.

## 2026-11-18 · La ficha de cada fuente: de dónde viene, cómo se procesa, qué sacamos

**Pedido (Felipe, por Christian, de la cátedra).** Que se entienda de dónde viene cada dato y cómo está procesado, en
todas las fuentes, al pasar el mouse por arriba.

**Cómo quedó.** Cada fuente tiene una ficha (`FUENTE_INFO`) con tres partes: *De dónde viene* (el dataset, quién lo
publica, cuándo se bajó, la licencia cuando importa), *Cómo lo procesamos* (la cuenta exacta: proporción, media de 3
años, división por las 35 búsquedas de moda, el clasificador CLIP desde 2022…) y *Qué sacamos* (qué dice ese dato en la
app y si entra al modelo, lo comprueba o es contexto). Debajo, las observaciones y, sobre una curva, el término y el
valor de ese año. Se suman cinco fuentes que no tenían ficha: Google Shopping, Amazon, H&M, los informes de Lyst y CLIP.
La ficha aparece en todos los números medidos que ya tenían su fuente, sobre cada curva del gráfico de capas, en la
leyenda, en los siete recuadros del diagrama de datos de Acerca de y en cada fuente del pie. Con el dedo, se toca.

Demo 8 de 8. Capturas en `diseno/fuentes_2026-11-18/`.

## 2026-11-18 · El bug de las fotos negras en Preguntar: la causa y el arreglo

**Devolución (Felipe).** En Preguntar algunas fotos se ponen en negro de la nada, sin patrón. Encontrar la causa, no
taparla con un color, y poner un estado de carga.

**Lo que se descartó, medido.** No son rutas rotas ni imágenes que faltan: ninguna respuesta de error de assets.vogue.com
(las URLs sospechosas devuelven 200 con curl). No es la carga diferida de la banda: medida cada 3 segundos durante 90, con
red lenta simulada, en Chrome y en WebKit (el motor de Safari, Mac y iPhone), ninguna foto visible de la banda queda sin
cargar después de los primeros segundos.

**La causa.** `asPintar()` reescribía el chat entero con `innerHTML` cada vez que algo cambiaba: un mensaje nuevo, el
«leyendo…», la cuenta regresiva cuando Groq pide esperar (una vez por segundo). Eso destruía y volvía a crear todas las
imágenes de todas las respuestas anteriores; cada una arrancaba vacía y mostraba el fondo negro de su caja hasta volver a
cargar y decodificar. Por eso eran «algunas, de la nada»: las que justo se estaban rearmando. Medido con un
MutationObserver: un solo look de ejemplo recreaba las imágenes dos veces.

**El arreglo.** `ltRender()`: cada mensaje del chat se compara con el que ya estaba; si es igual no se toca, y si cambió,
las fotos ya cargadas se mudan al mensaje nuevo en vez de rehacerse. Medido: diez redibujos seguidos crean cero imágenes
nuevas y los elementos son los mismos. Además, `fotosCargando()`: mientras una foto baja, su caja muestra una placa con un
brillo suave (oscura en las bandas, clara en el chat) y la foto aparece con un fundido; si no llega, dice «foto no
disponible». Se aplica al chat, a la entrada y a la banda de Tendencias.

**De paso.** En las fotos de una respuesta («Lo que más sube») el crédito y el nombre del atributo se pisaban abajo: el
crédito pasa arriba.

Demo 8 de 8 a 1400 y 393 px. Capturas en `diseno/fotos_negras_2026-11-18/`.

## 2026-11-18 · Qué modelo contesta y cuántos tokens, a la vista

**Devolución (Felipe, tercera vez).** En Preguntale a CICLO tiene que verse, discreto pero accesible, qué modelo contesta,
por qué API y el consumo de tokens. Es lo que evalúa el criterio de integración de IA.

**Por qué no se veía.** El pie con modelo y tokens existía desde el 17/11, pero sólo se dibujaba en las respuestas que
escribía el modelo de lenguaje, o sea sólo con una clave de Groq cargada. Sin clave (el caso de casi cualquiera que abre
la app) no aparecía en ningún lado.

**Cómo quedó.**
- Debajo de la caja, siempre: «IA: openai/gpt-oss-120b · API de Groq · última consulta N tokens · conversación N», o sin
  clave «IA: sin clave, contestan las reglas de CICLO (0 tokens) · las imágenes las lee CLIP en tu navegador». Al tocarlo
  se despliega: el modelo y el endpoint, qué se le manda (el prompt v9, sólo las partes de los datos que nombra la
  pregunta, la pregunta; nunca una fila), los tokens consulta por consulta (entrada y salida) y el total, el límite del plan
  gratis, cómo se lee una imagen (CLIP ViT-B/32 con transformers.js, sin tokens, la foto no sale de la computadora) y qué
  pasa sin clave.
- En cada respuesta, un pie que dice quién la hizo: «Escribió: openai/gpt-oss-120b · API de Groq · 5.730 tokens (5.412
  entran, 318 salen)», «Contestó: reglas de CICLO con los datos medidos, sin modelo de lenguaje · 0 tokens» o «Leyó la
  imagen: CLIP ViT-B/32 (OpenAI), en tu navegador · sin tokens».

Probado sin clave y con una clave falsa y la API de Groq simulada en el test (la respuesta simulada trae su `usage`), a
1400 y 393 px. Demo 8 de 8. Capturas en `diseno/modelo_tokens_2026-11-18/`.

## 2026-11-18 · Un tratamiento por pantalla, y las fotos que tardaban

**Devolución (Felipe).** La banda de fotos estaba igual en Tendencias, Diseñar, El ciclo, Preguntar y Acerca de: entrás
cinco veces y ves lo mismo. Se queda sólo en Tendencias, donde la sección se llama «qué se está moviendo» y las fotos se
mueven; cada pantalla con un tratamiento que diga lo mismo que la sección. Además: «sigue habiendo fotos en negro».

**Un error mío de proceso.** Armé las propuestas en una copia y volví a preguntar antes de aplicarlas, así que en la
app no cambió nada y la banda siguió en todas las secciones. Se aplicó directamente.

**Cómo quedó.**
- *El ciclo · cuándo picó y cuánto tardó en volver.* Una línea de tiempo de fotos: lunares, 2010–2023, catorce marcos.
  Hay foto donde la pasarela medida pasa el 60 % de su máximo y marco vacío donde no (lunares es el atributo con el dibujo
  más claro: está en 2015, se va en 2016, vuelve de 2017 a 2019, se va en 2020, vuelve en 2021–2022 y se va en 2023). Las
  fotos son looks etiquetados «Polka Dot» del corpus completo, elegidas a ojo. Ningún número: la sección contada en fotos.
- *Diseñar · vos construís algo.* Las fotos no se mueven: se acumulan. Un panel «Tu look, hasta ahora» al costado (arriba
  en el celular) suma una pieza por cada elección real: el dibujo de la prenda, la foto del tipo, del material o de la
  estampa cuando existe en `FOTO_ATR`, el color como muestra, y un marco punteado con lo que falta elegir.
- *Preguntar · una conversación.* La pantalla vacía arranca con una sola foto grande (del público de tu perfil), las
  preguntas sugeridas y una invitación clara: «Sumá tu diseño», que abre el selector de archivos. Los looks de ejemplo
  pasan a texto; las fotos aparecen dentro de las respuestas.
- *Acerca de · el método.* Una pared de miniaturas del corpus al ancho de la pantalla (340 a 1400 px) con «1.281.633 looks
  de desfile… Acá hay 340. Para verlos todos harían falta 3.770 pantallas como esta»; la cuenta se ajusta a la pantalla.

**Las fotos en negro, la segunda causa.** Medido con curl: el servicio de imágenes de Vogue (CloudFront) genera cada
tamaño a pedido. Un tamaño que nadie pidió antes tarda alrededor de un segundo («Miss from cloudfront»); uno ya pedido,
un cuarto de segundo («Hit»). La app pedía la misma foto en seis tamaños distintos (240, 480, 640, 720, 960, 1280), así
que casi siempre caía en el caso lento, y la banda de 28 fotos tenía su fondo casi negro a la vista durante segundos. Ahora
toda foto mostrada se pide a 640 px (el tamaño de las tarjetas de Tendencias): la banda de Tendencias reusa las fotos que
ya bajaron las tarjetas y carga sus fotos visibles en menos de un segundo. La placa de carga de las bandas pasa a ser
clara (oscura se leía como una foto negra) y las miniaturas de la pared se piden con carga diferida, para no frenar la
página.

Demo 8 de 8 a 1400 y 393 px. Capturas en `diseno/tratamientos_2026-11-18/`.

## 2026-11-18 (noche) · Diseñar, con fotos de pasarela

**Pedido (Felipe).** Diseñar quedó blanco. Usar el tratamiento de Tendencias: foto de pasarela de cada prenda con la
silueta como etiqueta. «Tu look hasta ahora» está desprolijo: ordenarlo o sacarlo.

**Cómo quedó.** Las once prendas muestran una foto de pasarela (la de su tipo más representativo: pantalones con el jean
recto, faldas con la maxi, buzos con el de athleisure…) y su dibujo en una etiqueta blanca en la esquina, sin caja,
como las tarjetas de Tendencias. En el paso de tipo, los que tienen foto propia (los cinco vestidos, minifalda y maxi,
remera y musculosa, trench, campera, capa…) la llevan igual.

**Decisiones discutibles.**
- *Un tipo sin foto propia conserva su dibujo*, aunque eso deje la grilla mezclada: prestarle la foto de otro tipo
  diría algo falso de esa prenda. Lo mismo materiales, colores, estampas sin foto y detalles: siguen con su muestra.
- *«Tu look hasta ahora» se sacó como panel.* Repetía lo que ya mostraba la barra de abajo («Tu diseño»), que se queda:
  ahora cada elección lleva su miniatura (la foto o el color), así que la composición está ahí, alineada y sin duplicar.

Demo 8 de 8 a 1400 y 393 px. Capturas en `diseno/disenar_fotos_2026-11-18/`.

## 2026-11-18 (noche) · La pasarela 2024–2025, publicada

**Lo que terminó de correr.** 48.000 fotos más del dataset tonyassi/vogue933k (20.000 por año de 2024 y 2025 en total,
10.000 de 2022 y de 2023 para el empalme), cada una bajada a 400 px sólo para calcular su vector CLIP. El clasificador de
cada atributo se aplicó a esa muestra y 2024–2025 se empalmaron sobre 2022–2023 (la proporción entre el dataset nuevo y el
original en esos dos años).

**El control.** Un año nuevo entra sólo si su intervalo de 90 % (bootstrap, 400 remuestreos) abarca 25 puntos del índice o
menos. Pasan 13 de 15: denim, buzo, cuero, floral, animal print, cargo, encaje, kimono, capa, trench, cuadros, blazer e
Y2K, con intervalos de 2 a 18 puntos. Lunares (27–32) y piel (21–25 en un año, pero el otro no) quedan hasta 2023.
Lo que dicen: el denim sigue arriba (98 y 97), el encaje sube (86 y 95), el trench vuelve a subir (76 y 85), el kimono
baja (52 y 50), el cargo baja (67 y 72).

**Decisiones discutibles.**
- *2024–2025 se muestran, pero no entran al K-means.* El modelo sigue con las mismas ventanas (pasarela hasta 2023).
  Correrlas a 2023–2024, como la búsqueda, movería etapas otra vez y es una decisión para Felipe, no para la noche.
- *Se adoptó la corrida grande entera.* Al sumar el bootstrap cambiaron los negativos al azar de cada clasificador y
  2022–2023 se movieron entre 0,4 y 5 puntos. En vez de mezclar corridas, se usó la grande para 2022–2025 y se
  recalculó el K-means: ninguna de las 17 etapas cambia (nivel y momento se mueven centésimas).

Scripts en `codigo/pasarela_clip/`; resultados en `datasets_procesados/pasarela_clip/`.

## 2026-11-18 (noche) · El ciclo, todos los atributos en movimiento

**Pedido (Felipe).** La línea de tiempo de lunares mostraba un solo atributo y no decía nada. Tiene que mostrar todos a la
vez y moverse: un eje de años 2004–2024, las fotos chiquitas flotando, subiendo cuando un atributo se acerca a su pico y
bajando cuando cae, con un movimiento que sea la serie medida y no una animación decorativa.

**Cómo quedó.** Los 48 atributos que tienen serie de búsqueda y foto de pasarela. Cada foto está, en horizontal, en el
año de su pico (los que pican el mismo año se abren en abanico) y, en vertical, a la altura de su búsqueda en el año del
cursor. El cursor recorre 2004–2024 en veinte segundos (interpolando entre años), se detiene dos segundos y vuelve a
empezar; un año enorme en Bodoni dice dónde está. Al llegar a su pico una foto toca el techo y muestra su nombre. Se puede
pausar, volver a 2004 y tocar una foto para abrir ese atributo abajo. Con «reducir movimiento» queda quieta en 2024.

**Decisiones discutibles.**
- *La altura va del peor año al pico de cada atributo*, no de 0 a su máximo. La búsqueda de un atributo casi nunca cae a
  cero, así que con 0–máximo todo flotaba entre el 30 y el 90 % y no se veía el ciclo. Sigue siendo la serie medida (la
  misma de Tendencias, frente a 35 búsquedas de moda), en su propio rango, y el texto lo dice.
- *La búsqueda, no la pasarela*, porque es la serie que llega a todos los atributos y de 2004 a 2024; la pasarela sólo
  existe para 13.
- *El eje en horizontal es el año del pico*, para que la ola que sube vaya acompañando al cursor y se vea que cada
  atributo tuvo su momento.

Demo 8 de 8. Capturas en `diseno/ciclo_movimiento_2026-11-18/` (tres momentos de la animación).

## 2026-11-18 (noche) · Preguntar: la foto rota, menos texto

**Pedido (Felipe).** La foto única tiene que ir cambiando entre marcas; «Sumá tu diseño» tenía un choclo de texto; menos
texto y más aire en toda la pantalla.

**Cómo quedó.** La foto rota cada 4 segundos entre ocho looks de casas distintas (del público del perfil primero), con
fundido y su crédito; sólo pasa a la siguiente cuando ya cargó, así nunca aparece un hueco. «Sumá tu diseño · subí una
foto o un dibujo» en una línea. La presentación queda en una frase («Por un atributo, una marca o un diseño tuyo.») y los
looks de ejemplo en una fila «Probá con: Trench · Denim · Cuero».

**Decisión discutible.** Sale «También podés soltar una imagen en cualquier parte»: explicaba algo que el botón de sumar
diseño ya ofrece. Soltar una imagen sigue funcionando igual.

Demo 8 de 8. Capturas en `diseno/preguntar_noche_2026-11-18/`.

## 2026-11-18 (noche) · Acerca de rota

**Pedido (Felipe).** La pared de miniaturas quedó bien; que la sección rote como Tendencias: la pared, después los
diagramas, y así.

**Cómo quedó.** Arriba de las seis secciones, un escenario con tres vistas: «El corpus» (la pared con 1.281.633),
«Las fuentes» (el diagrama de datos) y «El modelo» (qué entra, qué se calcula, qué sale). Cambian cada 9 segundos con
fundido; las pestañas permiten elegir una (y entonces se detiene) y hay Pausar. Los diagramas siguen también dentro de sus
secciones.

**Decisión discutible.** *En el celular no rota*: ahí los diagramas se apilan y miden más de una pantalla, y cada cambio
movería la página entera. Queda la pared, ahora con 14 columnas para que se vean cientos de looks y no 70.

Demo 8 de 8. Capturas en `diseno/acerca_rota_2026-11-18/`.

## 2026-11-18 (noche) · El brief, con tensión

**Pedido (Felipe).** El juego funciona pero es tibio. Buscar tensión, no más contenido: una racha con algo que perder, el
veredicto por partes con ritmo, y un resultado que dé ganas de contar.

**Cómo quedó.** Se hicieron las tres cosas.
- *La racha.* Clavás un brief con 7/10 o más para su casa. La racha cuenta los clavados seguidos y se guarda en el
  navegador con tu mejor marca. Antes de aceptar un brief se ve qué está en juego («Racha: 3 · si este no llega a 7,
  vuelve a cero»); al terminar, «Racha: 4 briefs clavados seguidos · tu récord» o «Se cortó la racha: ibas 3».
- *El veredicto por partes.* Primero, sólo el puntaje, enorme, contando hasta su número, con «Clavado», «Casi» o
  «Errado»; al segundo, la racha; a los 2,6 s el título; después cada elección con lo que sumó o restó; a los 5 s la
  comparación entre las tres escalas; al final, la frase y los botones. Antes llegaba casi todo junto y el puntaje al final.
- *La frase.* «Mi look: 3/10 para Bottega Veneta, 6/10 para COS, 6/10 para Zara.», con «Copiar». El botón principal
  dice «Seguir la racha →» si clavaste.

**Decisiones discutibles.** El umbral de 7 para «clavado» y de 5 para «casi» los fijé yo. La racha vive en el navegador
(no hay cuentas): se pierde si se borran los datos del sitio.

Demo 8 de 8 a 1400 y 393 px. Capturas en `diseno/brief_racha_2026-11-18/` (el veredicto a 1, 3 y 8,5 segundos).

## 2026-11-18 · La pasarela 2024–2025 entra al modelo

**Pedido (Felipe).** «Metele 2024–2025 al modelo también.» Anoche se mostraba en los gráficos pero el K-means seguía con
la pasarela hasta 2023.

**Cómo.** Las ventanas de la pasarela se corren dos años: nivel = media 2024–25 sobre el máximo 2010–2025; momento =
media 2023–25 contra 2020–22. La búsqueda no cambia (hasta 2024; 2025 sigue afuera por la deriva de Google Trends).

**Decisiones discutibles.**
- *Lunares y piel conservan sus ventanas viejas* (2022–23; 2021–23 contra 2018–20): no pasaron el control de 2024–2025.
  El modelo mezcla, para esos dos, ventanas que terminan dos años antes. La alternativa era sacarlos del K-means.
- *Centroides nuevos.* Arrancar k=4 de los centroides guardados dejaba un óptimo peor (inercia 27,7). Se tomó el mejor de
  50 arranques con semilla 42 (inercia 23,1) y se guardó como `KM.cent`, así que la app sigue siendo determinista.
- *Silhouette más baja:* k=4 0,30 (antes 0,31); k=2 0,28, k=3 0,30, k=5 0,31. Sigue sin elegir cuatro, igual que antes.

**Qué cambió.** 6 de 17 etapas:
- jeans rectos y ajustados, kimono, capa y piel pasan de «en pico» a «saturada»;
- el cargo pasa de «en ascenso» a «en pico» (en la pasarela bajó desde 2022: 98 → 67 y 72).

Quedan: en ascenso Y2K y jeans amplios; en pico buzo, floral, trench, cargo y blazer; saturada, los diez restantes.
Ninguno cae en retorno ni en emergente.

**Reddit (no preregistrada, mismo criterio).** η² = 0,71, p = 0,013 (antes 0,83 y 0,0025): se sigue sosteniendo. Baja el
η² porque el cargo, que crece +187 % en Reddit, deja el grupo de arriba, pero ahora el crecimiento medio baja de etapa en
etapa (en ascenso +194 %, en pico +64 %, saturada −29 %); antes pico y saturada daban casi lo mismo (−14 % y −17 %).

Scripts: `codigo/pasarela_clip/km_2025.py`, `km_final_2025.js`, `prueba_reddit_modelo_2025.py`. Actualizados la app
(KM, textos de Acerca de, El modelo, fuentes y el contexto del LLM), `app/llm/ciclo_datos.md`, readme, racional e
hipótesis.

## 2026-11-24 · Rediseño, fase A: la letra y el sistema

La Entrega 4 volvió con 6/10 (devolución completa en `entregas/entrega_4/devolucion.md`; el plan por fases en
`entregas/entrega_4/plan_rediseno.md`). Esta fase responde a tres puntos:

- «Legibilidad: tamaños muy chicos y fuentes con muy poco cuerpo.»
- Las anotaciones a mano: «Paleta por rol (acción / info / foto / ilustración) y Tipografías como escala (Heading 1,
  2, 3, 4, párrafo), cada estilo con un significado y una acción distintos».
- En clase: «La Bodoni queda SOLO en el logo CICLO»; «texto ≥ 16 px, etiquetas ≥ 12 px, títulos en medium o
  semibold»; «todo lo que es link va en color de link y subrayado; un botón se ve como botón»; y de la devolución
  escrita, «el botón “ojo para Chanel” no tiene que verse como link».

**La letra, a mano y no con `git revert`.** Los commits de la Bodoni (17/11: `5bb1766`, `032c769`, `746f429`,
`93f973e`, `f6d6043`) mezclan la letra con cambios que se quedan (la entrada con fotos, Reddit de hombres). `--moda`
apunta a `var(--sf)`; salen el corte óptico (`opsz` 96), el `font-size-adjust` y la cursiva de los créditos; los «Bodoni
Moda» escritos a mano (reglas sueltas y los dos `<h3>` de Lyst y la alfombra roja) pasan a `var(--sf)`. Pesos y tracking
de los títulos, de `fb5baa4` (el último commit sin Bodoni): 600 y −0,025 em. La Bodoni queda sólo en el logo (Google Fonts
la carga sólo en 500). Sale IBM Plex Mono, que ningún elemento usaba; Archivo se queda porque los botones del menú la usan.
Felipe ya lo había pedido a la mañana («a los profesores les gustaba esa letra y la Bodoni quedó rara»); la clase lo
confirmó, con el logo como excepción.

**El sistema** (lámina: `diseno/sistema_2026-11-24/`; documentado en CLAUDE.md). H1 56/36 · H2 32/26 · H3 22/20 en 500 ·
H4 18 · Párrafo 17 (secundario 16) · Etiqueta 12 en MAYÚSCULAS · Dato 40/34. Medido antes y después en las siete
pantallas: antes, 619 textos a 13 px y 18 combinaciones de tamaño y peso; después, nada que se lea bajo 16 px, y lo que
queda en 12 son etiquetas, marcas de procedencia y créditos de foto. Los textos de los gráficos ya se veían a 13 px reales
(`etiquetasSvg()` corrige la escala de cada SVG); una regla con `!important` sobre el texto de SVG rompía esa corrección y
se sacó. Paleta por rol: acción (azul, sólo lo que se toca), info, señal, foto, ilustración.

**Links y botones, relevados uno por uno.** «¿Tenés ojo para Chanel?» era texto azul suelto: ahora es botón principal.
«Cambiar», «Copiar link de este diseño» y «Ver otro atributo» no se veían como links: ahora van en azul y subrayados.
Los ejemplos de Preguntar (Trench, Denim, Cuero) eran mitad pill y mitad link: ahora son botones secundarios. Pausar y
«Desde 2004», botones secundarios. Sobre una foto (la entrada), el link va en blanco.

**Dos errores de la fase, corregidos antes del commit.** Forzar `display` en los botones hizo aparecer «← Volver» en el
primer paso de la entrada; y con los pills más grandes, el «?» de El ciclo se montaba sobre «Faldas» en el celular.

**Qué no cambia todavía.** La entrada con las tres preguntas, el menú y Tendencias siguen como estaban: son las fases
B, C y D. Capturas antes y después, a 1400 y 393 px: `diseno/rediseno_2026-11-24/A/`. `probar_demo.js` sin clave: 8 de 8
en los dos anchos.

## 2026-11-24 · Rediseño, fases B y C: el home, el proyecto y el menú

Responde a estos puntos de la devolución (`entregas/entrega_4/devolucion.md`):

- «El home tiene que narrar de dónde sale la información, qué período cubre y qué se puede obtener.»
- «Diferenciar el uso con y sin logueo. Las tres preguntas sin contexto no arman expectativas; si no ramifican, que
  vayan en una sola pantalla. Con el carrusel de fotos el problema sigue.» A mano, sobre la entrada: «No se entiende el
  camino» y «¿Para qué género?».
- En clase: «Al entrar no hay preguntas»; «Crear tu proyecto: nombre del proyecto + email + las tres preguntas, TODO EN
  UNA SOLA PANTALLA, con una línea que diga qué cambia cada respuesta»; el menú «CICLO · Mis ciclos · Diseñar · Explorar
  ciclos · Preguntar · El brief · Acerca de», sin «Más», y «Cambiar perfil» como un avatar con iniciales que abre «Mis
  proyectos · Mi perfil · Salir».

**La portada: la serie.** Se probaron las dos que pidió la cátedra, una foto sola con el texto al costado y una serie de
pasarela que corre, en un prototipo aparte (`diseno/rediseno_2026-11-24/B/`). Felipe eligió la serie. Las fotos son las
de la entrada vieja (`GATE_FOTOS`), enlazadas desde Vogue; la fila se frena al pasar el mouse y no se mueve si el sistema
pide menos movimiento.

**El home** son cinco bloques cortos: qué es (una etapa, no una predicción), cómo funciona (medimos, agrupamos, te decimos
qué hacer), de dónde salen los datos, qué obtenés con proyecto y sin él, y el formulario. La tabla de fuentes dice período,
cuánto y **cada cuánto se actualizaría**, que también pedía la devolución («¿Cada cuánto se actualizan los datos?»): hoy
todo se bajó una vez, entre septiembre y noviembre de 2026; Trends, Reddit y Shopping se renovarían cada mes, Vogue con
cada temporada, Lyst cada trimestre; H&M, Amazon y Zara son datasets cerrados y no cambian. Se dice así, sin prometer una
actualización que no existe.

**Para qué sirve cada pregunta, dicho al lado.** Género: qué foro de Reddit se lee y qué fotos se ven; «Google y Vogue no
separan por género: esas curvas son de todos» (revisado en los datos antes de escribirlo; ver el plan). Para una marca o
por tu cuenta: por tu cuenta, donde una marca espera, vos explorás. Tipo de marca: los plazos, y con ellos la señal (la
frase sale de `CONSEJO`: fast fashion todavía llega con el atributo en pico; high fashion, en el pico, espera).

**Con y sin proyecto.** Sin proyecto, arriba a la derecha dice «Crear proyecto» y Mis ciclos avisa que las señales son de
una marca contemporary de ejemplo. «Sólo estoy mirando» entra a Explorar ciclos. Con proyecto, el avatar con iniciales está
siempre a la vista, también en el celular (va fuera del menú desplegable), y Mis ciclos abre con «PROYECTO Invierno Zara ·
Mujer · Para una marca · Fast fashion · Editar».

**Sin servidor.** No hay cuentas: tu nombre, tu email y tus proyectos quedan en el navegador (localStorage). Se dice junto
al campo del email, al pie del formulario, en Mi cuenta y en Acerca de. Se sumó «Tu nombre» al formulario, que la consigna
no listaba, porque las iniciales del ejemplo de la cátedra (Felipe Berney → FB) salen de un nombre; si no hay nombre, salen
del email.

**Lo que no se borró.** La entrada de tres pasos (`#v-perfil`) queda en el código pero no se muestra; los links viejos que
la abrían ahora llevan a «Crear tu proyecto». Los links compartidos con perfil (`?c=…&v=…&pu=…`) siguen abriendo su vista.

**Probado.** Un recorrido automático a 1400 y 393 px: abre en el home; «Sólo estoy mirando» → Explorar ciclos; sin nombre
avisa; «por mi cuenta» cambia la tercera pregunta; crear → Mis ciclos con el proyecto arriba y «FB»; el avatar abre su menú;
al recargar sigue el proyecto; un segundo proyecto queda abierto; salir → home. Sin errores. `probar_demo.js` se actualizó
(el paso 1 ahora crea un proyecto en el home) y da 8 de 8 en los dos anchos. Capturas en `diseno/rediseno_2026-11-24/BC/`.
Errores de la fase, corregidos antes del commit: la regla vieja de «sin esquinas» dejaba cuadrados el avatar y los pills;
en el celular, «Menú» se partía en dos líneas y «Crear proyecto» tocaba el borde.

**Pendiente.** `capturar_recorrido.js` todavía recorre la entrada vieja. Mis ciclos sigue siendo Tendencias por dentro
(fase D) y Explorar ciclos sigue siendo El ciclo (fase E). Falta el link de la página que mostró Cristian.

## 2026-11-24 · Rediseño, fase D: Mis ciclos

Responde a la devolución sobre «Qué se está moviendo»: «demasiados niveles de información. Un gráfico por vez, con un
texto con su conclusión. ¿Qué unidad tiene el eje vertical? ¿Qué misión cumple la pantalla? ¿Qué período y qué alcance?
¿Qué son las 8 tarjetas? Ordenarlas por entrar / esperar / salir», y a lo pedido en clase para Mis ciclos (D).

**La misión, en una línea:** «Qué atributos conviene usar en tu proyecto ahora, y por qué». Arriba, el proyecto.

**Las tarjetas ya no son 8.** Eran la lista vieja `T`. Ahora son los 65 atributos que tienen serie medida, y la pantalla
dice qué es cada tarjeta («un color, una estampa, un corte o un material con datos medidos») y de dónde sale la señal.
Van agrupadas: ▲ Entrar (24 para fast fashion), ■ Esperar (12), ▼ Salir (29), y dentro de cada grupo por cuánto se
movieron. Cambian con el tipo de marca: es la regla de `CONSEJO`.

**Qué filtra el proyecto, de verdad.** Se revisó antes en los datos (`entregas/entrega_4/plan_rediseno.md`). El tipo de
marca y el vínculo cambian la señal. El público cambia la capa de Reddit de cada tarjeta: un proyecto de mujer ve sólo el
foro de mujeres, uno de hombre sólo el de hombres, «sin género» los dos. Google Trends y Vogue no separan por género, y se
dice en la pantalla y en el gráfico. Cuando un foro no tiene el término se dice («sin el término en el foro de mujeres»),
no se rellena. Un caso: en el foro de mujeres el jean baggy está como «baggy jeans» y «mom jeans» por separado, no sumados;
las series están en índice 0–100 y no se pueden sumar sin los conteos, así que se usa «baggy jeans» y la tarjeta lo dice.
La categoría filtra todo (tarjetas y gráficos), desde una barra que queda pegada arriba con la búsqueda.

**Gráfica: un gráfico por vez, con su conclusión.** Salen «Qué está en su máximo», «Lo que vuelve» y «Uno contra otro», y
la rotación automática. Quedan dos, que se eligen:
- **Gana y pierde terreno** (el nombre lo eligió Felipe entre tres): ganan arriba, pierden abajo, uno debajo del otro y más
  grandes, con un eje vertical fijo de 0 a 100. La línea de la unidad: «el índice de búsqueda mundial de Google Trends, de 0
  a 100, donde 100 es el año en que más se buscó ese término entre 2004 y 2024 (…). “+50” quiere decir que subió 50 puntos
  de esa escala entre 2022 y 2024». Se verificó en los datos que las 65 series tienen su máximo en 100. Ya no es una
  selección fija de diez: son los cinco que más se movieron hacia cada lado dentro del filtro. Conclusión, calculada: «De
  los 65 atributos, 29 ganaron terreno y 32 lo perdieron entre 2022 y 2024. El que más ganó es Jeans baggy (+50); el que
  más perdió, Blusa (−31)».
- **Cuándo picó cada uno**, ahora una línea de tiempo con los años en el eje, arriba y abajo. Cada punto naranja abre la
  ficha de la fuente al pasar o al tocar. Conclusión: «De los 65 atributos, 5 tuvieron su máximo en 2023 o 2024».

**Sale la banda de fotos** arriba de Mis ciclos: las tarjetas ya son fotos, y era un nivel de información más.

**Probado** a 1400 y 393 px: 65 tarjetas en tres grupos, la barra pegada al bajar, buscar «jean» (3), Vestidos (5), los dos
gráficos con su conclusión, la ficha al pasar por un punto, el aviso sin proyecto; sin errores. `probar_demo.js` se
actualizó (el paso 2 recorre Tendencias y Gráfica) y da 8 de 8 en los dos anchos. Capturas en
`diseno/rediseno_2026-11-24/D/`. Corregido antes del commit: en el celular, las tarjetas iban de a una y después la segunda
columna se salía de la pantalla.

**Lo que esta fase no resolvió, y Felipe marcó al revisar:** la ficha de un atributo (Rayas, Floral) y Explorar ciclos
todavía muestran lo mismo para todos: abrir Rayas con un proyecto de mujer muestra Reddit de hombres, y Floral da el mismo
gráfico en Mis ciclos y en Explorar. Mis ciclos tiene que mostrar sólo lo del proyecto en todas sus pantallas. Queda para
la próxima fase, junto con rehacer el home de cero.

## 2026-11-24 · Mis ciclos y Explorar, distintos; de dónde es cada dato

Felipe, al revisar la fase D: «MIS CICLOS vs EXPLORAR CICLOS: tienen que mostrar información DISTINTA. Hoy es la misma.
Ejemplo del error: proyecto “Mujer · para una marca · fast fashion”. Abro Rayas y aparece Reddit HOMBRES. Mal. Abro Floral
en Mis ciclos y en Explorar: el mismo gráfico, los mismos 22 y 44. Mal. MIS CICLOS = solo lo de mi proyecto.» Y Cristian,
en clase: que se sepa de qué países es la información de Google Trends y de Reddit, de dónde viene cada cosa.

**La causa.** La ficha de un atributo y Explorar dibujaban con la misma función (`recSeries()`), que siempre sumaba los dos
foros de Reddit, y Explorar mostraba además la decisión para tu perfil. Las tarjetas de Mis ciclos que no tenían ficha
vieja llevaban directo a Explorar.

**Ahora.** Desde Mis ciclos, cualquier atributo abre su ficha del proyecto: arriba «Para “Invierno Zara” · Mujer · Para
una marca · Fast fashion», la señal con su porqué, la etapa, la búsqueda 2022→2024, el Reddit **sólo del foro de tu
público** y tu ventana (hasta 2026 ±14 para fast fashion); el gráfico de capas tiene sólo ese foro y marca tu ventana.
Explorar muestra lo mismo para todos: los dos foros, sin señal y sin ventana, y dice por qué («Explorar muestra los datos
de todos, sin señal: no sabe para quién diseñás»), con un link a «Ver floral para “Invierno Zara”». La ficha tiene su
propio link (`#ficha/floral`). Rayas con un proyecto de mujer: búsqueda y Reddit mujeres, nada de hombres.

**De dónde es cada dato** (verificado en `datasets/` y en el readme de las series antes de escribirlo): Google Trends y
Google Shopping, todo el mundo, con los términos en inglés; aparte, 14 términos en español sólo de Argentina. Reddit:
r/femalefashionadvice y r/malefashionadvice, foros en inglés, sin país (Reddit no dice de dónde es cada usuario). Vogue
Runway: desfiles de París, Milán, Nueva York, Londres y otras semanas de la moda. Amazon: reseñas de amazon.com. H&M: el
dataset no dice de qué país son las compras, y así se dice. Está en la ficha de cada fuente (la que aparece al pasar el
mouse por un número) y en las dos propuestas del home.

Probado a 1400 y 393 px con un proyecto de mujer: Rayas y Floral en Mis ciclos sin Reddit de hombres y con ventana;
en Explorar con los dos foros, sin señal ni ventana; el link de la ficha la reabre; sin errores. `probar_demo.js`: 8 de 8
en los dos anchos. Capturas en `diseno/rediseno_2026-11-24/ficha/`. Error corregido antes de cerrar: «Ver en Explorar»
abría siempre el jean baggy.

## 2026-11-24 · El home, de cero: una foto por idea

Felipe, al revisar el home de la fase B: «El de ahora no sirve. Hoy arranca con el mismo carrusel de pasarela que Mis
ciclos. El home tiene que ser DISTINTO a cualquier pantalla de la herramienta»; sin créditos sobreimpresos en las fotos;
la lógica de loopsii.com («secciones cortas, una idea por pantalla, que aparecen animadas una por una con el scroll,
ordenado, simple, conciso. Copiá esa lógica, no el estilo»); y «el final no puede parecer una encuesta».

**Qué se miró de Loopsii.** Cada sección es un título grande y casi nada de texto; los pasos van numerados («1/6»); todo el
pedido de alta es un botón. De ahí: una idea por pantalla, que aparece al llegar, y un cierre con un solo botón.

**Dos direcciones, renderizadas** (`diseno/rediseno_2026-11-24/home2/`): 1 · «una palabra por vez», tipográfica y
centrada, con la pregunta y un atributo que rota sobre su etapa real; 2 · «una foto por idea», editorial. **Felipe eligió la
2.** A la izquierda, una sola foto de pasarela, quieta y grande, que cambia cuando cambia la idea (1/6…6/6); a la derecha,
la idea. Nada de carrusel ni de tarjetas: lo contrario de Mis ciclos. Los créditos de las seis fotos van al pie.

**Cinco ideas y el cierre:** la pregunta («En qué momento está cada color, estampa, corte o material»), qué es («Una etapa
para cada atributo. No una predicción»), cómo funciona (tres pasos), de dónde salen los datos (dos fuentes deciden, con
país y período; el resto comprueba) y qué obtenés (Entrar, Esperar, Salir). El cierre: «Creá tu proyecto», nombre del
proyecto, email, las tres opciones como selectores con una línea cada una, y un botón; «Sólo estoy mirando» subrayado.
Sale «Tu nombre», que había sumado la fase B y la consigna no pedía: las iniciales salen del email (felipe.berney@… → FB)
o del nombre, si se carga en Mi perfil. El mismo formulario edita proyectos en Mi cuenta.

**Probado** a 1400 y 393 px: el recorrido de proyectos completo (34 verificaciones) y `probar_demo.js` 8 de 8 en los dos
anchos, ya con el formulario nuevo. Corregido antes del commit: en el celular la foto de cada idea quedaba corta (la regla
global de imágenes le ganaba al ancho). Capturas en `diseno/rediseno_2026-11-24/home2/en_la_app_1400.jpg` y `_393.jpg`.

## 2026-11-24 · Rediseño, fase G: Preguntar, con la IA andando

Devolución: «En “Preguntale” no funciona la IA»; a mano: «¡Faltan ejemplos de conversación!»; en clase: «Que la IA funcione
sin pegar una clave: Netlify Function con GROQ_API_KEY como variable de entorno (nunca en el repo)», «Ejemplos de
conversación visibles (pregunta + respuesta), no sólo botones» y «Sale lo de los tokens de arriba (los 8.000 por minuto).
Queda sólo la línea chica debajo de la caja».

**La función.** `netlify/functions/preguntar.mjs` recibe lo mismo que la app le mandaba a Groq (instrucciones, sólo las
métricas que nombra la pregunta y la pregunta) y lo reenvía con la clave del proyecto, que vive en Netlify. Como la clave es
del proyecto, se cuida: sólo los dos modelos que usa la app, tope de 900 tokens de salida, mensajes acotados, y sólo desde
GitHub Pages, Netlify o localhost (otro origen: 403). La app pregunta primero si el servidor tiene clave; si no la tiene o no
responde, contesta con las reglas de CICLO, como antes, y lo dice. Quien pega su propia clave sigue yendo directo a Groq.
Probado en producción: «¿Qué material le va a un jean baggy?» lo contestó openai/gpt-oss-120b por la función (6.414 tokens),
sin pegar nada; la línea de abajo dice «Groq, con la clave de CICLO».

**Ejemplos de conversación.** Con el hilo vacío, debajo de las sugerencias, «Así contesta CICLO»: dos preguntas con su
respuesta. No están escritas a mano: se calculan en el momento con las mismas reglas y datos con que CICLO contesta sin
modelo de lenguaje («lo que más ganó es Jeans baggy (+50 puntos), Gamuza (+29) y Falda maxi (+21)»; el floral, con la señal
del proyecto), y cada una dice «Contestó: reglas de CICLO con datos medidos, sin modelo de lenguaje», con un «Preguntalo» que
la manda al hilo. Mostrar una respuesta del modelo guardada de antes sería presentar algo viejo como si fuera de ahora.

**Los tokens.** Sale la frase de los 8.000 por minuto del detalle; queda la línea chica debajo de la caja (modelo, quién pone
la clave y tokens de la conversación).

`probar_demo.js` sin clave: 8 de 8 en los dos anchos (ahora, con la función activa, la pregunta del paso 6 la contesta el
modelo). Capturas en `diseno/rediseno_2026-11-24/G/`.

## 2026-11-24 · Rediseño, fase E: Explorar ciclos

Lo pedido en clase: «Explorar ciclos (reemplaza a El ciclo, la parte INFORMATIVA). Todo, SIN el filtro del proyecto. Queda:
el selector y el gráfico de lo que clickeás, y abajo SOLO los tres gráficos separados de jeans (amplios, medios, ajustados),
uno cada uno. Sale: el gráfico apilado de jeans por corte, el de color, el último gráfico y toda la información extra.»

**Queda:** el título «Explorar ciclos» con una línea («Todos los atributos, para todos: sin tu proyecto y sin señal»), los
filtros por grupo y las tarjetas con foto para elegir, el recorrido de lo que elegís (etapa y búsqueda, sin señal; el gráfico
de capas con los dos foros de Reddit; un epígrafe de una línea) y los tres jeans, cada uno en su gráfico.

**Sale:** el gráfico animado de arriba (el año corriendo con las fotos), el apilado de jeans por corte, «El retraso, atributo
por atributo» (el último gráfico), el panel de al lado (cuándo tocó techo cada capa, quién lo llevó a la pasarela, la lectura),
la lista completa repetida, el link a Retornos y todas las notas. «El de color» lo interpretamos como el gráfico animado de
arriba, el único con color que no estaba en la lista de lo que queda; si era otro, se saca igual de fácil. Las tarjetas antes
se ordenaban por la señal del perfil; Explorar no tiene perfil, así que ahora van por el pico más reciente.

Las partes que salen quedan ocultas en el HTML (algunas funciones todavía escriben en ellas) y se borran en la limpieza de
texto (J). `probar_demo.js` 8 de 8 en los dos anchos; la prueba de Mis ciclos contra Explorar sigue pasando. Capturas en
`diseno/rediseno_2026-11-24/E/`.

## 2026-11-24 · Rediseño, fase H: El brief

Lo pedido en clase: «Centrado como antes, el veredicto y el puntaje también. Sale “Tu look hasta ahora”. Sin temporadas 2028:
sólo años que cubren los datos».

**Centrado.** El título, el encargo, cada paso del juego (la pregunta, las opciones y «Volver») y el veredicto (el puntaje,
la etiqueta, la racha, la frase, cómo sumó cada elección, las tres casas, la frase para copiar y los botones) van en una
columna centrada, en la computadora y en el celular.

**Sale lo elegido hasta ahora.** «Tu look, hasta ahora» ya no aparecía en Diseñar desde el 18/11; en El brief quedaba su
resto: la tira de abajo de cada paso con lo ya elegido («Slip · Material · Estampa»). Sale; queda sólo «Volver».

**La temporada.** Decía el horizonte de decisión de cada categoría (`PERFIL.hasta`: «Otoño 2028» para high fashion), un año
del que no hay ningún dato. Ahora dice 2025, el último año con pasarela; el veredicto sigue saliendo de la búsqueda
2022→2024, como antes.

`probar_demo.js` 8 de 8 en los dos anchos. Capturas antes y después del encargo, del juego y del veredicto en
`diseno/rediseno_2026-11-24/H/`.

## 2026-11-24 · Rediseño, fase F: la ficha dice que no predice

A mano, sobre la ficha de Rayas: «¿Qué algoritmo usan para predecir?». En clase: «Que quede claro que no predice: qué es la
etapa (K-means), qué es lo punteado (cono), qué es 100 en el eje».

Debajo del gráfico, en la ficha del proyecto y en Explorar, un bloque a la vista («Cómo se lee · CICLO no predice»), no
escondido detrás de un «?», con tres partes:

- **La etapa:** sale de un K-means, que agrupa a los 17 atributos con pasarela y búsqueda según cuánto aparecen y cuánto se
  buscan hoy y le pone a cada grupo el nombre de la etapa más parecida: dice dónde está, no adónde va. Si el atributo no entra
  al K-means, lo dice y explica de dónde sale su señal.
- **Lo punteado:** no es un pronóstico; es el cono, cuánto se movió de verdad la búsqueda a cada distancia en los 224 tramos de
  nuestra historia. Cuando hay menos de tres capas no se dibuja, y lo dice.
- **El 100:** el año en que más apareció o se buscó ese atributo en esa fuente; no compara un atributo con otro.

Probado a 1400 y 393 px con Rayas (sin etapa, dos capas) y Floral (con etapa, tres capas) en Mis ciclos y en Explorar.
`probar_demo.js` 8 de 8. Capturas en `diseno/rediseno_2026-11-24/F/`.

## 2026-11-24 · Rediseño, fase I: Acerca de, corto

Lo pedido en clase: «Rediseñarlo entero: organizado, corto, y que lo que se despliega se vea desplegable (flecha o +, estado
abierto o cerrado)». Y de Cristian: que se sepa de qué países es la información y de dónde viene cada cosa.

**Corto.** Sale la pared de fotos con sus tres pestañas que rotaban. Debajo del título y su párrafo quedan ocho partes,
todas cerradas, cada una en una sola línea; los diagramas grandes que antes estaban siempre a la vista (las fuentes y el
modelo) aparecen sólo al abrir su parte.

**Desplegable que se ve desplegable.** Cada parte se abre tocando su título o un «+» en un círculo azul (acción) a la
derecha; abierta, el círculo se llena y muestra «−». El estado se lee también para un lector de pantalla
(`aria-expanded`). Antes era una pastilla que decía «Abrir».

**Dos partes nuevas.** «De dónde es cada dato»: una tabla con cada fuente, de dónde es (Google Trends y Shopping, todo el
mundo en inglés; los 14 términos de Argentina, en español; Reddit, foros en inglés, sin país; Vogue, las semanas de la moda
de París, Milán, Nueva York, Londres y otras; Amazon, amazon.com; H&M, el dataset no lo dice; Zara, zara.com un día), su
período, cuánto y cada cuánto se actualizaría. En el celular muestra fuente, de dónde y período. «Tus datos y tu proyecto»:
qué se guarda en el navegador y qué sale de tu computadora (sólo lo que le preguntás a Preguntar, que va a Groq).

Probado a 1400 y 393 px: ocho partes, «+» abre y «−» cierra, sin la pared, sin errores. `probar_demo.js` 8 de 8. Capturas
en `diseno/rediseno_2026-11-24/I/`.

## 2026-11-24 · Rediseño, fase J: el texto

Pedido en clase: «Sacar todo el texto de relleno escrito por IA. Releé cada línea: si no explica un dato ni ayuda a decidir,
sale. Ejemplo de lo que no tiene sentido: “la búsqueda de 2023–24 sobre su punto más alto de 2004”. Pasame la lista de lo que
sacás y lo que reescribís».

La lista completa está en `entregas/entrega_4/texto_que_sale.md`. Se releyeron los textos visibles de todas las pantallas con
un proyecto de ejemplo. La mayor parte del relleno ya había salido en las fases D a I junto con lo que lo mostraba (las cinco
lecturas rotativas de Tendencias, con el ejemplo de la devolución; las notas y el panel lateral de El ciclo; la pared de Acerca
de; la frase de cada tarjeta, que repetía sus tres números). En esta fase se reescribieron cinco textos: el párrafo de las
tarjetas de Mis ciclos (a la mitad); el «?» de Preguntar, que decía que la respuesta la escribe un modelo «con tu clave de
Groq» y desde el 24/11 ya no es así; dos adelantos de Acerca de que daban vueltas; y el pie, que decía «Última lectura de
datos: 21.10.2026» cuando Reddit de hombres se bajó el 17/11.

Quedan sin pasar por este criterio las pantallas que no están en el menú (El modelo, Marcas, Retornos, Adiviná): no se llega a
ellas desde la app. `probar_demo.js` 8 de 8 en los dos anchos; el recorrido de proyectos, 34 de 34.


## 2026-11-24 · Vuelta K, punto 1: la primera pantalla del home define

Pedido de Felipe después de ver la dirección 2: «Sacá “Crear tu proyecto” y “Sólo estoy mirando” de la PRIMERA pantalla.
Van solo al final. Primera pantalla: una definición clara de qué es CICLO. Que se entienda de entrada que es una herramienta
de moda, para quién es y qué te da. Hoy “¿En qué momento está cada color, estampa, corte o material?” no se entiende sola».
Y de la devolución: el home tiene que explicar qué es antes de pedir nada.

Tres versiones del título y la bajada:

1. **«Cuándo usar una tendencia, y cuándo dejarla.»** Etiqueta: «Una herramienta de moda para diseñadores y marcas». Bajada:
   «CICLO cruza 25 años de desfiles con 20 de búsquedas en Google y te dice, para cada color, estampa, corte o material, si
   en tu proyecto conviene entrar, esperar o salir».
2. «Si una tendencia de moda sube, está en su pico o ya pasó.» Bajada: «Para diseñadores y marcas: 65 colores, estampas,
   cortes y materiales, medidos en la pasarela y en Google».
3. «Una herramienta de moda que te dice en qué momento está cada tendencia.» Bajada: «Para diseñar con datos: …».

Se eligió la 1. La etiqueta dice qué es y para quién, el título dice qué te da en palabras de quien diseña (usar, dejar), y la
bajada dice de dónde sale y qué decide. La 2 describe etapas, que es el vocabulario del modelo y no del usuario; la 3 dice
«herramienta» en el título y se lee como un eslogan. Los números de la bajada son los de la app: Vogue 2000–2025, Google
2004–2024. «Tendencia» en el título es el término de quien llega; adentro la app sigue diciendo «atributo».

Los dos botones salen de arriba y quedan sólo en «Creá tu proyecto», al final (el formulario ya tenía «Sólo estoy
mirando»). El botón «Crear proyecto» del menú, arriba a la derecha, sigue: es del encabezado de toda la app, no del home.
Abajo de la primera pantalla, «Bajá para ver cómo funciona ↓», con la flecha que sube y baja despacio (sin movimiento si el
sistema pide menos animación); tocarlo baja a la siguiente idea. En el celular la foto de arriba se achica a un tercio de la
pantalla para que el aviso entre sin bajar. Queda igual el resto: la foto que cambia con el scroll, «Tres pasos», «Dos
fuentes deciden», «Una señal para tu proyecto» y «Creá tu proyecto».

## 2026-11-24 · Vuelta K, punto 4: la franja de fuentes, sólo en el home

Pedido: «Sacá la franja de abajo de fuentes (“pasarela · búsqueda · redes · mercado…”). Va solo en el home». En el home el
pie sigue entero. En las demás pantallas queda una sola línea: CICLO · la fecha de los datos · «Datos y código abiertos» ·
«Copiar link de este diseño» (el link sirve en cualquier pantalla). De dónde es cada fuente sigue en Acerca de y en el «?»
de cada número.

`probar_demo.js` 8 de 8 a 1400 y a 393 (el paso 1 ahora toca el aviso y baja hasta «Creá tu proyecto»). Capturas en
`diseno/rediseno_2026-11-24/K/` (`antes_*`, `1_despues_*`, `4_despues_*`).

## 2026-11-24 · Vuelta K, punto 2: Mis ciclos, dos secciones a la vista

Pedido: «Arriba de todo, la GRÁFICA: el gráfico de antes de “qué sube y qué baja”, filtrado por mi proyecto. GANA TERRENO
arriba y PIERDE TERRENO abajo, uno debajo del otro, a todo el ancho. Con la línea que explica qué es “+50”. Debajo: “MIS
TENDENCIAS”… Que se entienda que son dos secciones: título claro en cada una, no un selector que esconde una de las dos…
La barra de búsqueda y los filtros de atributos SALEN de Mis ciclos y pasan a Explorar ciclos». Y de la devolución:
«MIS CICLOS = solo lo de mi proyecto».

Sale el selector Tendencias | Gráfica y la barra (buscador, categoría y cuenta). Quedan dos secciones con su título H2,
una debajo de la otra: **«Qué gana y qué pierde terreno»** (la conclusión calculada, la línea de «+50», Gana terreno arriba
y Pierde terreno abajo a todo el ancho) y **«Mis tendencias»** (las tarjetas por señal, como estaban; los grupos ▲ Entrar,
■ Esperar y ▼ Salir pasan a H3, porque ahora están adentro de una sección). Sale también «Cuándo picó cada uno» de Mis
ciclos: era la otra pestaña del selector y no es lo pedido.

**Qué se puede filtrar y qué no.** El gráfico es la búsqueda mundial de Google, que no separa por género ni por tipo de
marca: las curvas son las mismas para cualquier proyecto, y la pantalla lo dice en una línea («Qué cambia con tu
proyecto»). Lo que sí es del proyecto se agregó debajo de cada gráfico: los cinco nombres con su señal para tu proyecto
(▲ Entrar / ▼ Salir), que llevan a la ficha. Reddit sigue filtrado por el público del proyecto en las tarjetas y en la
ficha (Mujer → sólo el foro de mujeres). En el celular el eje de años mostraba «2022» y «2024» encimados: queda 2016 ·
2020 · 2024 y la franja dice «22→24».

`probar_demo.js` 8 de 8 en los dos anchos (el paso 2 ya no toca el selector). Capturas `K/2_despues_radar_*`.

## 2026-11-24 · Vuelta K, punto 3: Explorar ciclos, el buscador arriba y el recorrido de cualquier atributo

Pedido: «Arriba, exactamente como estaba la parte de arriba de Mis ciclos: el buscador y los chips de categoría (Todos,
Jeans, Pantalones, Faldas, Vestidos…). Las dos cosas. El gráfico grande del recorrido (hoy solo Jeans baggy) con un
selector para cambiarlo a CUALQUIER atributo (satén, rayas, floral…). Sacá los tres gráficos chicos de jeans de abajo». Y
aparte: «limpiá lo oculto de Explorar».

**Arriba.** La barra que estaba en Mis ciclos (el buscador con la lupa, «N de 65») pasa a Explorar, con los chips de
categoría abajo del buscador en vez del desplegable. Queda fija arriba al bajar, como estaba. En la compu los chips van en
dos filas; en el celular, en una fila que se desliza. El buscador busca en el nombre, la categoría y los términos de
Google y Vogue; si no encuentra nada, lo dice. Con una búsqueda escrita se muestran todos los resultados, sin el «Ver los
65».

**El recorrido de cualquier atributo.** Al lado del título «El recorrido de …» hay un selector con los 65 atributos,
agrupados por categoría. Antes había una lista escondida («Ver otro atributo», que ya estaba oculta) y sólo se cambiaba
tocando una tarjeta, que sigue andando.

**Sale.** «Los jeans, por corte» y sus tres gráficos. Y lo que estaba escondido desde la fase E (`<div hidden
class="exsale">`): el panel «Cuándo tocó techo cada capa», «Quién lo llevó a la pasarela», la «Lectura», la cuota de
jeans apilada, el gráfico del retraso y las notas largas. Se borraron también las funciones que sólo dibujaban ahí
(`lagChart`, `jeansShare`, `jeansSub`, `pintarJeans`), el gráfico animado que ya no se llamaba (`cicloTL`, con su CSS y las
fotos de lunares que usaba) y la lista oculta de atributos. `JE` y los nombres visibles de los términos quedan: los usan
Diseñar y Acerca de. La app pesa 1.129 KB (antes 1.151).

Probado: buscar «sat» deja Satén (1 de 65), «zzz» dice que no hay nada, Faldas filtra, el selector cambia el recorrido a
Rayas y a Floral; 65 opciones, sin errores. `probar_demo.js` 8 de 8 en los dos anchos. Capturas `K/3_despues_*`.

## 2026-11-24 · Vuelta K, punto 5: El brief, sólo años con datos y la jerarquía del encargo

Pedido: «Siguen apareciendo temporadas 2025. Solo años con datos de búsqueda (hasta 2024). Revisá todos los encargos.
Jerarquía del encabezado: hoy “Miu Miu · Otoño 2025 · Una falda” tiene todo al mismo nivel y con mayúscula inicial. La
casa es lo principal, la temporada una etiqueta chica en mayúsculas y la prenda un subtítulo. Revisá esa misma jerarquía en
toda la app (casa / temporada / prenda, atributo / dato / fuente)».

**2024.** La temporada de los 15 encargos sale de una sola cuenta (`BF_TEMP` + el año), así que el cambio alcanza a
todos: Otoño 2024 para lujo y contemporary, Primavera 2024 para fast fashion. 2024 es el último año de la búsqueda medida
(Google, corregida); el veredicto ya leía 2022→2024. No queda ningún 2025–2028 en El brief. Los años de las fotos («Miu Miu ·
Spring 2023 · Vogue Runway») son el crédito de la foto de referencia, no la temporada del encargo, y quedan.

**Jerarquía.** En los tres lugares donde aparece el encargo: la casa en 600 (22 px en la tarjeta y el veredicto, 18 en el
encabezado de cada paso), la temporada como Etiqueta (12, mayúsculas, gris) y la prenda como subtítulo (20 en la tarjeta,
16–17 en gris en los pasos y el veredicto). En la tarjeta la etiqueta dice «BRIEF · OTOÑO 2024» y todo el texto queda
alineado a la izquierda (antes la etiqueta y la racha iban centradas y la casa a la izquierda).

**El resto de la app.** Se revisó la misma jerarquía: las tarjetas de Mis ciclos y Explorar ya van atributo (H3) ·
categoría (Etiqueta) · datos con su rótulo; la ficha, categoría (Etiqueta) · atributo (H1) · datos; los créditos de foto,
12 px en caja normal (diseñador · temporada · año · Vogue Runway), que es la regla de crédito del sistema y no un
encabezado. No hizo falta cambiar otro lugar.

`probar_demo.js` 8 de 8 en los dos anchos. Capturas `K/5_despues_{brief,juego,ver}_*`.

## 2026-11-24 · Vuelta K: el recorrido del readme, rehecho

Pedido: «actualizá capturar_recorrido.js». El script recorría la entrada vieja de tres preguntas, que ya no se muestra.
Ahora hace, con clicks de verdad y sin nada guardado: el home, «Bajá para ver cómo funciona», «Creá tu proyecto» (Mujer ·
Para una marca · Fast fashion), Mis ciclos (la gráfica y Mis tendencias), la ficha de Jeans baggy, Diseñar con el atributo
fijo, Explorar, el recorrido de Satén elegido en el selector, Preguntar y El brief, en la compu y en el celular, más la
rama «Por mi cuenta» (donde la marca espera, Explorar). Borra antes las capturas viejas de la carpeta, para que no queden
imágenes de una entrada que ya no existe. El readme muestra el recorrido nuevo.

Al revisar las capturas apareció un problema: en Explorar la barra fija (buscador y dos filas de chips) tapaba el título del
recorrido al bajar. En Explorar la barra deja de ser fija; en Mis ciclos ya no hay barra.

## 2026-11-24 · Vuelta L, punto 0: tres arreglos chicos y el racional al día

Felipe aprobó las tres mejoras anotadas al cerrar la vuelta K («aplicá las 3 mejoras de acerca de»):
- En Acerca de, el adelanto de «Cómo se arma una señal» estaba en negro con otra clase; ahora es gris como los otros siete.
- Acerca de terminaba con 120 px de aire debajo de la última parte; quedan 40 y la última parte sin línea abajo.
- «Aceptar el brief» era un botón negro de contorno; es la acción principal de la pantalla y pasa a azul lleno, como pide
  el sistema (acción = azul).

El racional cuenta el recorrido nuevo (home → crear tu proyecto → Mis ciclos → ficha → Explorar → Preguntar → El brief),
qué filtra de verdad el proyecto y la vuelta K en la línea de tiempo. PDF regenerado. `probar_demo.js` 8 de 8 en los dos
anchos. Capturas en `diseno/rediseno_2026-11-24/L/`.

## 2026-11-24 · Vuelta L, punto 1: el título del home, otra vez

Pedido: «El título “¿Cuándo usar una tendencia y cuándo dejarla?” no me convence, sobre todo el “usar”. Puede ir por el
lado de “cuándo entrar en una tendencia”, pero reformulalo. Dame 5 opciones y poné la más clara».

1. **«Cuándo entrar en una tendencia, y cuándo salir.»**
2. «Entrá a tiempo en cada tendencia.»
3. «Sabé cuándo entrar en una tendencia.»
4. «Llegá a tiempo a cada tendencia.»
5. «Cada tendencia tiene su momento. CICLO te dice cuál.»

Se eligió la 1: dice las dos decisiones con las mismas palabras que la señal de la app (▲ Entrar, ▼ Salir), así que lo
que promete el título es lo que después aparece en cada tarjeta. La 2 y la 4 prometen llegar a tiempo, que es una
predicción, y CICLO no predice. La 3 deja afuera salir. La 5 es un eslogan en dos frases. Queda igual el resto: la
etiqueta, la bajada «CICLO cruza…», «Una etapa para cada atributo. No una predicción.», los tres pasos y las fuentes.

`probar_demo.js` 8 de 8 en los dos anchos. Capturas `L/1_antes_*` y `L/1_despues_*`.

## 2026-11-24 · Vuelta L, punto 2: Mis ciclos más corto, y qué filtra de verdad la gráfica

Pedido: «GANA TERRENO / PIERDE TERRENO: confirmame que están calculados con los filtros del proyecto (Mujer · para una
marca · fast fashion) y que cambian si cambio el proyecto (probalo con Hombre · por mi cuenta · nicho…). En la pantalla,
una línea chica que diga con qué filtros está hecho. Más chicos y más concisos… Sacá el texto explicativo de las
tarjetas… Las fotos tienen que aparecer mucho más arriba».

**La respuesta honesta: no cambian.** Probado con los dos proyectos: los dos gráficos, sus diez atributos y la frase
(«29 ganaron terreno y 32 lo perdieron») son idénticos, porque salen de la búsqueda mundial de Google, que no separa por
público ni por tipo de marca. Incluso las señales de esos diez son iguales (los cinco que más suben dan Entrar y los que
más caen dan Salir con cualquier perfil). Lo que sí cambia con el proyecto está debajo: Mis tendencias pasa de ▲ Entrar 24
· ■ Esperar 12 · ▼ Salir 29 (Mujer · para una marca · fast fashion) a ▲ Entrar 20 · ■ Explorar 12 · ▼ Salir 33 (Hombre ·
por mi cuenta · de autor), y el Reddit de cada tarjeta pasa del foro de mujeres al de hombres. No se inventó un filtro:
la línea chica que pidió Felipe dice exactamente eso («Hecho con la búsqueda mundial de Google, que no separa por público
ni por tipo de marca: es igual para todos los proyectos. Con tu proyecto (…) cambia la señal de cada uno»). Si se quiere
que la gráfica cambie de verdad con el público, la única fuente que lo permite es Reddit (un foro de mujeres y uno de
hombres): queda como propuesta, no se hizo.

**Más corto.** La conclusión pasa a una frase y el «+50» a una línea en la misma frase. Salen el rótulo de las listas,
la línea «Los cinco que más se movieron…» y el párrafo arriba de las tarjetas («Cada tarjeta es un atributo…»). Los
gráficos bajan de 300 a 165 px de alto y, en la compu, van lado a lado (gana a la izquierda, pierde a la derecha); en el
celular siguen uno debajo del otro. Antes Felipe había pedido uno debajo del otro: en la compu se cambió porque el pedido
de esta vuelta es que las fotos lleguen antes, y apilados la primera tarjeta seguía fuera de la pantalla.

**Resultado:** la primera tarjeta pasa de y ≈ 1.780 a y ≈ 850 px en la compu (se ve sin bajar en una pantalla de 900) y
de ≈ 2.400 a ≈ 1.275 en el celular. Queda igual el encabezado del proyecto, «Mis tendencias» y los grupos Entrar / Esperar
/ Salir. `probar_demo.js` 8 de 8 en los dos anchos. Capturas `L/2_despues_{mujer_marca_fast,hombre_propia_nicho}_*`.

## 2026-11-24 · Vuelta L, punto 4: Explorar termina en el recorrido

Pedido: «Sacá la última sección de abajo (el bloque de CICLO con fuentes y todo eso). Si querés, dejá solo la flecha para
volver arriba». En Explorar ciclos ya no aparece el pie (CICLO, la fecha de los datos, el código y «Copiar link»): la
pantalla termina en «Cómo se lee · CICLO no predice». Queda la flecha redonda para volver arriba. Para eso `mostrar()`
anota la vista en el `body` (`data-vista`). En el home el pie sigue entero; en las demás pantallas, la línea de la vuelta
K. `probar_demo.js` 8 de 8 en los dos anchos. Capturas `L/4_antes_*` y `L/4_despues_explorar_abajo_*`.

## 2026-11-24 · Vuelta L, punto 3: las fotos que faltaban

Pedido: «Faltan fotos de pasarela en: lycra, poliéster, pedrería, organza, neoprén, espiga, tul, gasa, zapatillas, corset
(Explorar) y cualquier otro atributo que hoy muestre dibujo o hueco. Recorré toda la app y listalos. Mismo método que
FOTO_ATR… Si alguna no tiene un buen candidato, decímelo en vez de poner una floja».

**La lista.** De los 65 atributos, 17 no tenían foto (todos aparecen en Mis ciclos y en Explorar): encaje, corset,
zapatillas, jardinero, polar, poliéster, lycra, neoprene, gasa, tul, organza, bordado, volados, tachas, flecos, pedrería y
espiga. Las 32 opciones de El brief ya tenían foto. Diseñar muestra dibujos a propósito (la silueta de cada corte).

**El método.** El mismo que `FOTO_ATR`: CLIP ViT-B/32 (pesos de OpenAI, vía transformers.js), tres frases en inglés por
atributo con tres plantillas («a runway look with…»), promedio normalizado, y coseno contra los 14.000 looks del índice de
la app (`app/clip/looks.bin`, Vogue Runway 2010–2023, 1.000 por año). Las 12 mejores de cada atributo se miraron a ojo en
hojas de contacto, y las dudosas, en grande (`diseno/rediseno_2026-11-24/L/fotos_candidatas/`). Hotlink a Vogue con
crédito (diseñador · temporada · año · Vogue Runway). El script queda en `codigo/buscar_fotos_clip.mjs`.

**Elegidas (15):** encaje (Nina Ricci, Spring 2015), corset (Catherine Malandrino, Fall 2012), zapatillas (Raeburn, Spring
2016, encuadre abajo), jardinero (Oak, Fall 2018), polar (Boss, Fall 2017), poliéster (Saul Nash, 2022, un conjunto de
nylon brillante), lycra (Mugler, Spring 2022), gasa (Bottega Veneta, 2010), tul (Giambattista Valli, Spring 2022), organza
(Selam Fessahaye, 2023), bordado (Sea, Spring 2022), volados (Milly, Fall 2011), tachas (Nicole Miller, Spring 2014),
flecos (R13, Spring 2019) y pedrería (Isaac Mizrahi, Fall 2010).

**Sin foto, a propósito (2):** **neoprene**: ninguna de las 12 muestra el material (CLIP trae vestidos negros lisos y
punto; el neoprene no se distingue de la tela en una foto de pasarela); y **espiga**: las candidatas son sacos y tapados
de tweed gris donde, a tamaño de tarjeta, no se ve el tejido en espiga. Quedan con su dibujo. Ahora 63 de 65 atributos
tienen foto. `probar_demo.js` 8 de 8 en los dos anchos. Capturas `L/3_despues_explorar_*`.

## 2026-11-24 · Vuelta M, punto 1: el home, qué diseñar y cuándo

Pedido: «Título: la idea es "QUÉ DISEÑAR Y CUÁNDO"… dame 5 opciones y poné la mejor. SACÁ entera la sección "Una etapa
para cada atributo, no una predicción"… Después del título va directo a cómo funciona… Fotos: la primera no convence.
Probá la verde como primera y proponeme otra si hay una mejor».

**Título.** Cinco opciones: (1) «Qué corte, qué estampa, qué color. Y cuándo.» (2) «Qué diseñar ahora, y qué dejar para
después.» (3) «Qué entra, qué sale, y cuándo.» (4) «Cada atributo tiene su momento. Diseñá en el tuyo.» (5) «El color, el
corte, la tela: cuándo conviene cada uno.» Va la 1: nombra el QUÉ con tres cosas concretas que se diseñan (las mismas que
mide CICLO) y deja el CUÁNDO solo, al final, como remate. La 2 suena a consejo genérico, la 3 a lista de tendencias, la 4 es
eslogan y la 5 es larga.

**Secuencia.** Se saca «Una etapa para cada atributo. No una predicción.» El home queda: título → Tres pasos (medimos,
agrupamos, te decimos) → Dos fuentes deciden → Una señal para tu proyecto → Creá tu proyecto. «Bajá para ver cómo funciona»
lleva a los tres pasos.

**Fotos.** Sale Burberry. La verde (Miu Miu, Spring 2023) va primera; siguen Hermès (naranja), Bottega Veneta (negra),
Saint Laurent (negra, la señal) y Valentino (blanca, en «Creá tu proyecto»). Alternativa para la primera, buscada con CLIP
(«a bold saturated color-blocked runway look…») sobre los 14.000 looks y elegida a ojo: Off-White Fall 2021, un traje
naranja, plano y de un solo color; no la puse porque pediste probar la verde. Capturas en `M/1_home/` (secuencia antes y
después a 1400 y 393, y `alternativa_offwhite_*`). `probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-24 · Vuelta M, punto 2: Mis ciclos, sólo lo del proyecto

Pedido: «Sacá "¿Qué atributos convienen en tu proyecto ahora y por qué?" y todo el texto de ese estilo. Arriba queda solo:
el proyecto, "Gana terreno / Pierde terreno" y la explicación de la fuente… más corta, más ordenada, más chica. Los dos
gráficos quedan UNO AL LADO DEL OTRO, chicos… Abajo de Mis tendencias, un gancho a El brief… que dé ganas de jugar».

- Fuera la frase de misión, el título «Qué gana y qué pierde terreno» (queda sólo para lectores de pantalla), la frase
  «De los 65 atributos…», la lista de nombres bajo cada gráfico y la frase de cada grupo («Conviene usarlos ahora.», etc.).
- El conteo pasa al título de cada gráfico: «▲ Gana terreno · 29 de 65», «▼ Pierde terreno · 32 de 65».
- Los dos gráficos, de 150 px de alto, lado a lado desde 700 px (antes desde 1000). En el celular siguen uno debajo del
  otro: a 393 px, lado a lado, cada uno tendría 170 px y los nombres no entran.
- La fuente, debajo, en 13 px y dos líneas: «Búsqueda en Google · todo el mundo · 2022→2024. +50 = subió 50 puntos; 100 =
  su año más buscado desde 2004.» / «Es igual para todos los proyectos; lo que cambia con «<proyecto>» es la señal de cada
  tarjeta.»
- El gancho: en vez del botón «¿Tenés ojo para Chanel?», un bloque negro con la foto del próximo encargo real (el mismo
  que te va a tocar), «Bottega Veneta te encarga un vestido para Otoño 2024.», una línea con la regla y la racha si la
  hay, «Aceptar el encargo →» (entra directo al paso 1) y «Otra casa» (cambia el encargo ahí mismo). Que sea concreto
  (una casa, una prenda, una fecha) es lo que da ganas de jugar; un botón genérico no.
- Técnica: El brief vive en otro bloque del script, así que el gancho se define al lado de El brief y se expone como
  `window.pintarGancho`. `probar_demo.js` 8 de 8 en los dos anchos (el paso 2 lee ahora el título del gráfico). Capturas
  `M/2_misciclos/antes_radar_*` y `despues_radar_*`.

## 2026-11-24 · Vuelta M, punto 3: Explorar, las tendencias del mundo

Pedido: «Renombrá lo que dice "todos los atributos para todos" a algo como "Explorar las tendencias del mundo": cualquier
género, cualquier mercado. Mis ciclos es MI proyecto; Explorar es TODO… Más tarjetas: hoy hay 3 filas, poné 2 más antes
del gráfico. El gráfico del recorrido, un poco más chico… Que el título sea el selector, tipo "El recorrido de [Jeans
baggy ▾]"».

- Título «Explorar las tendencias del mundo»; bajada «Cualquier género, cualquier mercado: los 65 atributos, sin tu
  proyecto y sin señal.» El menú sigue diciendo «Explorar ciclos» (cabe en la barra); el título de la pantalla es lo que
  separa MI proyecto de TODO.
- Tarjetas: cinco filas antes del recorrido, según cuántas columnas entran (3 × 5 = 15 en la compu, 5 en el celular);
  antes eran 12 fijas. «Ver los 65 atributos» sigue abajo.
- El título es el selector: «El recorrido de **Jeans baggy ▾**», el nombre en azul subrayado (la regla: azul = se toca) y
  con la flecha; el select mide lo que mide el nombre elegido (`rtAncho()`), no el más largo de los 65. Fuera la etiqueta
  «Ver el recorrido de» y el select suelto a la derecha.
- El gráfico, hasta 820 px de ancho (antes, todo el ancho).
- Las tarjetas siguen eligiendo el recorrido, y «Diseñar con…» sigue debajo del título. `probar_demo.js` 8 de 8 en los dos
  anchos. Capturas `M/3_explorar/antes_*` y `despues_*`.

## 2026-11-24 · Vuelta M, punto 4: una grilla para todas las pantallas

Pedido: «GRILLA (MUY IMPORTANTE, lo marcó Cristian). Hay muchas cosas tiradas a la izquierda y otras sueltas a la derecha.
Definí UNA grilla (columnas, márgenes, medianiles) para escritorio y celular, documentala en CLAUDE.md y alineá TODAS las
pantallas… Revisá también jerarquía y negritas… Mostrame cada pantalla con la grilla superpuesta antes y después».

**La grilla.** Compu: 12 columnas, medianil 24, margen 5,5 % del ancho (77 px a 1400) y contenido de 1280 como máximo.
Tableta: 8 columnas, medianil 20, margen 32. Celular: 4 columnas, medianil 16, margen 16. Se eligió 12 porque divide en 2,
3, 4 y 6, que son las cantidades que usa la app (dos gráficos, tres tarjetas en Explorar, cuatro en Mis ciclos, seis
opciones en Diseñar). Los márgenes que ya había (77 y 16) se conservan: lo que cambia es que todo cae en una línea.
Tokens en `:root` y documentación en `CLAUDE.md` («La grilla»). `?grilla` o Shift+G la superponen.

**Qué se movió, pantalla por pantalla** (medido con un script que lista lo que no arranca en una línea de columna):
- Home: la foto termina en la columna 6 y el texto va de la 8 a la 12 (antes, mitad y mitad con 70 px de relleno); los tres
  pasos, los dos números y las tres señales usan columnas; el pie, 4+2+2+2+2.
- Mis ciclos: «PROYECTO» estaba 18 px adentro; el texto de las tarjetas, 2 px; tarjetas de a 3 columnas; el gancho a El
  brief, foto en 1–5 y texto desde la 7.
- Explorar: las tarjetas tenían caja y 18 px de relleno (la foto quedaba en 95); ahora sin caja, de a 4 columnas, y la
  elegida con un contorno por fuera. El recorrido perdió su caja: la leyenda, el gráfico y «Cómo se lee» arrancan en la
  columna 1; el gráfico, hasta 8 columnas; los datos en 1–8 y la nota en 9–12. La tarjeta sin foto (espiga) ocupa su
  lugar con un recuadro gris que lo dice, en vez de dejar un hueco.
- Diseñar: de cinco opciones por fila (210 px sueltos) a seis de 2 columnas.
- Preguntar: un bloque de 760 px centrado a ojo pasa a las columnas 3–10, con la foto en 3 columnas.
- El brief: el bloque, columnas 3–10; cada opción, 2 columnas, centradas en el eje.
- Acerca de: el número en la columna 1, el texto desde la 2 (antes, 33 px), el «+» al final de la 12.
- Ficha: la señal en 1–6 y los datos en 7–12 (antes, 1 : 1,2).
- Mi cuenta: todo en 1–8 (antes, 960 px), el avatar en la columna 1 y el nombre desde la 2.

**Jerarquía y negritas.** Los tres números de cada tarjeta de Explorar estaban en 600 (45 negritas por pantalla): pasan a
400; quedan en 500–600 sólo los nombres y los títulos. El resto ya seguía la escala del sistema (H1 56 · H2 32 · H3 22 · H4
18 · Párrafo 17 · Etiqueta 12).

**Qué queda fuera de la línea, a propósito:** el relleno de adentro de una caja (la tarjeta del proyecto, las burbujas de
Preguntar), el texto centrado (El brief, centrado en el eje de la grilla) y los botones alineados a la derecha (terminan en
una línea). Capturas con la grilla encima, antes y después, en `M/4_grilla/` (`grilla_antes_*`, `grilla_despues_*` y una
por pantalla). `probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-24 · Vuelta M, punto 5: El brief, el veredicto centrado y tres ideas de archivo

Pedido: «El puntaje todavía está corrido a la izquierda: centralo bien, con todo el veredicto. Hacerlo más picante y
adictivo para diseñadores. A la gente de moda le encanta el ARCHIVO… Proponeme 3 ideas… SOLO con años que cubren nuestros
datos; revisá la cobertura real de Vogue y de la búsqueda antes de proponer. Con mockups, sin implementar hasta que
elija».

**El centrado.** El veredicto medía 720 px y estaba pegado a la izquierda de su bloque de 822: su centro caía en x=649
con la página centrada en 700. Ahora ocupa el bloque entero (columnas 3–10), y el número va en el eje exacto: una grilla
de tres (`1fr auto 1fr`) con el número en el medio y «/10» y la etiqueta colgando a la derecha, así la etiqueta no lo
empuja. También quedan centrados el título, la racha, el porqué y «El mismo look, en las tres escalas». Capturas
`M/5_brief/antes_veredicto_*` y `despues_veredicto_*`, con la grilla encima.

**La cobertura, antes de proponer.**
- Pasarela: 2000–2023 (902.566 looks); antes de 2010 las etiquetas detectan menos.
- Fotos que podemos mostrar: 2010–2023, porque el índice de la app tiene 1.000 looks por año con su foto.
- Búsqueda corregida: 2010–2024, y sus primeros años arrastran el arranque de la serie (muchos atributos tienen su
  máximo en 2010).
- Los 80 y los 90 no están en ninguna fuente. El «archivo» de CICLO va, entonces, de 2012 a 2021: hace falta una foto, un
  año con búsqueda y dos o tres años después para puntuar.

**Las tres ideas** (mockups con fotos y números reales en `M/5_brief/ideas_brief.html` y `ideas_brief_*.png`):
1. **Modo Archivo.** Un encargo de una casa en una temporada pasada, por ejemplo «Céline te encarga un abrigo para
   Otoño 2017» (foto Celine Fall 2017). Se puntúa con lo que pasó en los dos años siguientes y con la misma regla de hoy:
   trench −6, lana −1, lunares +23 dan 5/10.
2. **¿Lo viste venir?** Un look de archivo y un atributo, por ejemplo Gucci Fall 2016 y el bordado. Apostás si la
   búsqueda subió, se quedó o bajó en los tres años siguientes, y la curva se dibuja sola (48 → 33, −15). Funciona con
   racha.
3. **El desafío del día.** El mismo encargo para todos durante un día, sacado de la fecha, con 30 segundos de reloj.
   Termina con una línea para compartir: «CICLO · desafío 24/11 · 8/10 · ▲ ▲ ■ · 0:21».

Los looks se eligieron con CLIP filtrando por año y diseñador (`codigo/buscar_look_clip.mjs`, nuevo) y se miraron a ojo.
`probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-24 · Vuelta M, punto 6: las fotos que faltaban, en Diseñar

Pedido: «revisá de nuevo cuáles siguen sin foto (lycra, neoprén y las que falten) y completalas con el mismo método.
Listame las que no tengan un buen candidato».

**La revisión.** En Mis ciclos, Explorar y El brief faltaban sólo dos de los 65 atributos: neoprene y espiga. Lycra ya
tenía foto desde la vuelta L (Mugler, Spring 2022). El hueco grande estaba en Diseñar:
- 16 materiales y 17 estampas se mostraban como texturas dibujadas, no como fotos;
- 27 tipos de prenda (bermuda, hoodie, blazer, sandalias, gorra…) mostraban la silueta.

En total, 61 opciones sin foto.

**El método**, el mismo que `FOTO_ATR`:
- CLIP ViT-B/32 con tres frases en inglés por opción y tres plantillas, coseno contra los 14.000 looks del índice.
- Las 8 mejores de cada opción, en 16 hojas de contacto. Se eligieron a ojo y las dudosas se miraron en grande
  (`M/6_fotos/candidatas/`, script `codigo/buscar_fotos_diseniar_clip.mjs`).
- Los tipos se guardan como `prenda/tipo` («redondo» existe en buzos y en sweaters). Diseñar los busca así en los tres
  lugares donde pinta un tipo.

**Con foto ahora (53).**
- 14 materiales: jersey, morley, frisa, piqué, gabardina, lona, los tres denim, cashmere, paño, cuerina, nylon,
  acrílico y crepé.
- 15 estampas: liso, bretón, diplomática, bengala, toldo, pin dot, escocés, vichy, príncipe de Gales, ventana, rombos,
  cebra, toile y chevron.
- 24 tipos de prenda: pantalón largo, bermuda, capri, falda midi, top, camisa clásica, oversize y cropped, hoodie,
  canguro con cierre, buzo y sweater de cuello redondo, sweater en V, blazer, tapado, tapado de piel, puffer, sandalias,
  plataformas, texanas, piluso, gorra, cinturón y anteojos.

En los pasos de material y de estampa la foto va grande y la textura (o la muestra en tu color) queda en la esquina,
como la silueta en los tipos. Cambia la nota de abajo, que decía que las texturas estaban dibujadas porque las fotos de
tela no tenían licencia.

**Sin un buen candidato (8): quedan con su dibujo o su textura.**
- **Neoprene:** sigue sin uno que muestre la tela; la mejor, de Staud 2021, puede ser un punto grueso.
- **Espiga:** los sacos grises no dejan ver el tejido.
- **Pitón:** salen tigre y tweed.
- **Vaca:** salen lunares.
- **Paisley:** salen remolinos, un foulard y un floral.
- **Botinetas:** salen botas altas o zapatos.
- **Chatitas:** salen stilettos y mules.
- **Guillerminas:** ninguna se ve con la tira.

Los cortes de jean, los tiros y los fits siguen con silueta a propósito: CLIP no distingue cortes de jean (está en
`datasets/diccionario.md`). Los colores siguen con la muestra de color, que es el dato. Capturas
`M/6_fotos/despues_disenar_*`. `probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-24 · Vuelta M, punto 7: la app recorrida como dos usuarias

Pedido: «recorré toda la app como dos personas, una diseñadora de una marca fast fashion y alguien que solo ama la moda.
Anotá dónde te trabás, qué no se entiende, qué sobra y qué falta, con las reglas de Cristian (recorrido claro, jerarquía,
grilla, menos texto, links que parezcan links). Dame la lista ordenada por impacto y arreglá las 5 primeras».

**Los dos recorridos.**
- La diseñadora: home → Tres pasos → Creá tu proyecto (Mujer · Para una marca · Fast fashion) → Mis ciclos → la ficha de
  Jeans baggy → Diseñar con baggy → El brief.
- La que sólo ama la moda: «Sólo estoy mirando» → Explorar → una tarjeta → el recorrido → Preguntar → El brief → Acerca
  de → Mis ciclos sin proyecto.

Cada paso, en la compu y en el celular, en `M/7_recorrido/` (antes) y `M/7_recorrido/despues/`.

**La lista, por impacto:**
1. *Links que no parecen links.* Las tarjetas de Mis ciclos y de Explorar son el camino principal (a la ficha, al
   recorrido), pero nada dice que se tocan. Además, en la compu los datos de la primera tarjeta se partían («En /
   ascenso», «+50 / puntos»). **Arreglado:** «Ver la ficha →» y «Ver su recorrido ↓» en azul subrayado, y los valores en
   una sola línea.
2. *En Diseñar no se sabe en qué paso estás.* La barra 01…09 era gris sobre gris, el paso actual tenía apenas un borde y
   en el celular quedaba cortada. **Arreglado:**
   - «Paso 4 de 9» al principio;
   - los pasos hechos en azul subrayado, porque se puede volver;
   - el actual en una píldora negra llena;
   - los que faltan, en gris.
3. *Demasiado texto en las tarjetas de Diseñar.* Cada opción prestada traía «Sin serie propia. Mostrando: … Por qué: …»
   (cuatro a seis líneas en 12 px). **Arreglado:** una línea, «De pantalón largo, +9,4», con el porqué al pasar el mouse;
   y «Sin dato: se puede explorar.» en vez de una frase de dos líneas.
4. *El selector del recorrido.* La flecha «▾» a 0,6 em se leía como un punto («Cargo .»). **Arreglado:** un chevron
   dibujado, del color del link.
5. *Mis ciclos sin proyecto.* Quien entra por «Sólo estoy mirando» y toca «Mis ciclos» ve tarjetas de una marca de
   ejemplo bajo el título «Mis», con una línea chica. **Arreglado:** un aviso con borde, «Todavía no tenés proyecto. Lo
   que ves es un ejemplo…», y el botón «Crear tu proyecto» lleno.
6. El recorrido en el celular es muy largo: cuatro gráficos chicos apilados, la leyenda dos veces y el pie. *Pendiente.*
7. La jerga del home: «Un K-means junta…» no le dice nada a quien sólo ama la moda. *Pendiente* (por ejemplo, «Un
   algoritmo agrupa…»).
8. El pie dice «Copiar link de este diseño» en todas las pantallas, aunque no haya diseño. *Pendiente.*
9. En la ficha, «Diseñar con este corte» va antes de la señal: la acción aparece antes del dato que la justifica.
   *Pendiente.*
10. Después de «Sólo estoy mirando», Explorar no recuerda que estás sin proyecto (sólo lo dice el botón de arriba).
    *Pendiente.*

`probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-24 · Vuelta N, punto 1: las tarjetas que se desarmaban

Pedido: «en varias tarjetas con foto nueva, el texto se cae para abajo o queda desarmado. Pasa en Bucle, Vestido base,
Punto trenzado, Camuflado y otras… Buscá la causa (no lo parchees tarjeta por tarjeta), arreglalo y revisá TODAS las
tarjetas de las dos pantallas».

**La causa.** No eran las fotos. En la vuelta M puse los valores de los datos en una sola línea, para que «+50 puntos» no
se partiera. Pero cuando el atributo no aparece en Reddit, el valor era «sin el término en el foro de mujeres»: en una
línea se comía todo el ancho de la tarjeta, y la etiqueta («Búsqueda 2022→2024») quedaba en una columna de una letra.
Pasaba en todas las tarjetas sin Reddit (Bouclé, Vestido evasé, Camuflado…). Además, como cada tarjeta tiene distinta
cantidad de datos, «Ver la ficha» caía a alturas distintas en la misma fila.

**El arreglo, en la regla de la tarjeta.**
- La etiqueta tiene al menos la mitad del ancho, y el valor de texto puede partirse.
- El valor sin Reddit dice «no aparece»; el foro ya está en la etiqueta («Reddit, mujeres»).
- La tarjeta ocupa el alto de la fila y el link va al pie, así que en cada fila queda a la misma altura. Lo mismo en
  Explorar.

**La revisión.** Un script mira las 65 tarjetas de Mis ciclos y las 65 de Explorar a 1400, 1000 y 393 px y busca texto en
columnas angostas o que se salga de la tarjeta: cero casos. Capturas de las que fallaban en `N/1_bug/antes_*` y
`despues_*`. `probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-24 · Vuelta N, punto 2: los atributos sin foto, al final

Pedido: «Espiga: si no hay un buen candidato, no la busques más. Regla: un atributo sin foto NUNCA va en las primeras
filas… los que no tienen, al final de la lista completa. Revisalo en Mis ciclos y Explorar».

- Espiga no se busca más; queda sin foto, igual que neoprene.
- **Explorar.** El orden pone primero los que tienen foto y, dentro de cada parte, sigue por el pico más reciente. Las
  cinco filas antes de «Ver los 65 atributos» son todas con foto; espiga y neoprene quedan últimos en la lista completa.
- **Mis ciclos** no tiene una vista corta: muestra los 65 por señal. Dentro de cada grupo (Entrar, Esperar o Explorar,
  Salir) los que no tienen foto van al final. Para Mujer · Para una marca · Fast fashion, espiga y neoprene son las
  tarjetas 28 y 29 de Salir.

Verificado con un script en los dos anchos. Capturas `N/2_sinfoto/`. `probar_demo.js` 8 de 8.

## 2026-11-24 · Vuelta N, punto 3: Explorar, la foto del look y un selector compacto

Pedido: «No me gusta cómo agrandaste las tarjetas: cambió la proporción y las fotos quedan muy zoomeadas, no se ve la
prenda… mantené la grilla pero volvé a la proporción de foto de antes (que se vea el look) y ajustá el ancho de columna…
Agregá una fila más… El gráfico… no lo toques. El selector… la lista de opciones es enorme. Rediseñala más compacta:
agrupada por familia…, con buscador arriba, que no tape la pantalla».

**Las tarjetas.** La foto era 3:2 apaisada en las dos versiones. En la vuelta M la tarjeta pasó de 369 a 401 px de ancho,
el recorte se agrandó y una foto de cuerpo entero quedaba en un pedazo de torso. Ahora las fotos son verticales (4:5,
como en Mis ciclos): se ve el look entero.
- En la compu, cuatro por fila de 3 columnas cada una. Sigue en la grilla.
- En la tableta, cuatro; en el celular, dos.
- Seis filas antes de «Ver los 65 atributos» (antes cinco): 24 tarjetas en la compu y 12 en el celular.
- El gráfico no se tocó.

Comparación en `N/3_explorar/antes_ahora_propuesta_*`.

**El selector.** El nombre sigue siendo el título («El recorrido de Jeans baggy ⌄»), pero abre un panel, no la lista
nativa de 65 renglones:
- buscador arriba;
- los 65 como botones chicos en cuatro familias (Cortes y prendas, Materiales, Estampas, Detalles);
- el elegido, lleno;
- como máximo 60 % del alto, con su propio scroll;
- se cierra con Esc o tocando afuera.

No hay color entre los 65 atributos, así que no hay familia de color. El `<select>` queda escondido para los scripts.
Capturas `N/3_explorar/propuesta_selector_*`. `probar_demo.js` 8 de 8.

## 2026-11-24 · Vuelta N, punto 4: la fuente en una línea

Pedido: «El bloque de abajo del gráfico… sigue desordenado y apilado. Dejá UNA línea corta visible (fuente · período ·
qué es el +50) y el resto en un tooltip o ficha al pasar el mouse (y al tocar en el celular), como las fichas de fuente
que ya existen».

- **Mis ciclos.** La línea queda «Google, todo el mundo · 2022→2024 · +50 = subió 50 puntos ⓘ». Lo demás va en la ficha
  de fuente de siempre (`data-src`, clave nueva `gm` en `FUENTES`): 100 es el año más buscado desde 2004, no separa por
  público ni por tipo de marca, y lo que cambia con el proyecto es la señal.
- **Explorar.** La línea queda «Índice 0–100 de su propio máximo · punteado: no predice ⓘ», con la explicación completa
  en la ficha (clave `cx`).

Se abre al pasar el mouse en la compu y al tocar en el celular; es el mismo mecanismo que el resto de los números
medidos. Capturas `N/4_fuente/` (la línea y la ficha abierta, en los dos anchos). `probar_demo.js` 8 de 8.

## 2026-11-24 · Vuelta N, punto 5 y la idea 2: «¿Lo viste venir?» y el archivo

Pedido: «implementá la idea 2 del brief» y «Confirmame que todos los encargos usan años con datos. Premio: si clavás el
brief (o la racha), ganás una PIEZA DE ARCHIVO… Que se guarde en una colección ("Tu archivo") en Mi perfil, con piezas
por desbloquear… Elegí las piezas a ojo, solo looks que estén en nuestro corpus».

**Los años.** Los 15 encargos son de Otoño o Primavera 2024 y se puntúan con la búsqueda 2022→2024. Las 22 opciones
tienen su serie completa en esos tres años; ninguna tiene huecos. Las fotos de los encargos son de 2017 a 2023 y son sólo
la referencia visual.

**«¿Lo viste venir?».** Es una pestaña nueva en El brief, al lado de «El encargo».
- Aparece un look del índice que muestra un atributo (la foto de `FOTO_ATR`, elegida con CLIP y revisada a ojo) con año
  entre 2012 y 2021. Son 38 posibles.
- Apostás si la búsqueda mundial corregida subió, se quedó o bajó en los tres años siguientes, con el mismo umbral de
  ±3 puntos que El brief.
- Después la curva 2010–2024 se dibuja sola, con la ventana marcada y los dos números.
- La racha se guarda en el navegador (`ciclo.vv_racha`).
- Sólo usa años ya medidos: el último punto es 2024. No es un pronóstico.

**El premio.** Clavar un brief (7 o más) o acertar tres seguidas en «¿Lo viste venir?» desbloquea una pieza al azar entre
las que faltan. En el veredicto aparece un bloque negro: «Ganaste una pieza de archivo · n de 16», la foto, la casa y
«Ver tu archivo →». La colección se guarda en el navegador (`ciclo.archivo`) y se ve en Mi cuenta, «Tu archivo», con las
bloqueadas como «?».

**Las 16 piezas**, elegidas a ojo en hojas de contacto, todas del índice (2010–2023):
- McQueen Spring 2010 (la última colección completa de Lee McQueen);
- Dior de Galliano, Spring 2010;
- Chanel de Lagerfeld, Fall 2014 (el supermercado);
- Céline de Phoebe Philo, Spring 2011;
- Saint Laurent de Hedi Slimane, Fall 2013;
- Gucci de Alessandro Michele, Fall 2015 (su primera colección);
- Balenciaga de Demna, Spring 2017;
- Vetements, Spring 2016;
- Maison Margiela de Galliano, Spring 2016;
- Jil Sander de Raf Simons, Spring 2011;
- Comme des Garçons, Spring 2015;
- Rick Owens, Spring 2014;
- Jacquemus, Fall 2018;
- Bottega Veneta de Daniel Lee, Fall 2020;
- Loewe de Jonathan Anderson, Spring 2022;
- Miu Miu, Spring 2023.

Galliano de los 90, Tom Ford para Gucci y el primer Margiela no están: el índice empieza en 2010. Hojas en
`N/5_brief/ha_*.png`. Capturas del momento del premio y de Tu archivo en `N/5_brief/n_*`. `probar_demo.js` 8 de 8.

## 2026-11-24 · Vuelta N: los pendientes del recorrido de la vuelta M

Pedido: «arreglá los pendientes» (los puntos 6 a 8 de la lista de la vuelta M).
- **El recorrido en el celular era muy largo.** Saqué la leyenda repetida (cada gráfico chico ya dice su capa), la clave
  de líneas (está en la ⓘ de la línea de la fuente) y bajé cada gráfico chico de 150 a 120 px. Del título al pie pasa de
  1.390 a 1.056 px a 393 de ancho.
- **Jerga en el home.** «Un K-means junta a los que se mueven parecido…» pasa a «Un algoritmo junta a los que se mueven
  parecido y le pone nombre a la etapa.» El nombre K-means sigue en Acerca de y en la ficha.
- **«Copiar link de este diseño» en todas las pantallas.** Ahora aparece sólo en Diseñar y en la ficha de un atributo,
  que es donde hay algo para compartir.

Los dos que siguen pendientes (en la ficha la acción va antes de la señal; Explorar no recuerda que estás sin proyecto)
pasan a la revisión del punto 6. Captura `N/pendientes_recorrido_393.png`. `probar_demo.js` 8 de 8.

## 2026-11-24 · Vuelta N, punto 6: otro recorrido como diseñadora de fast fashion

Pedido: «otro recorrido rápido como usuaria de fast fashion: decime las 3 cosas que más traban y arreglalas».

Recorrido: home → crear (Mujer · Para una marca · Fast fashion) → Mis ciclos → Jeans baggy → Diseñar → El brief, en
la compu y en el celular (`N/6_recorrido/A_*`).

1. **Mis ciclos era una pared de 65 tarjetas.** Para llegar a «Salir» había que bajar 18.340 px en el celular (11.572 en
   la compu). Ahora cada grupo muestra dos filas y «Ver los 24 de Entrar» (el botón dice el grupo); los que no tienen
   foto siguen al final. La pantalla mide 5.179 px en el celular y 5.180 en la compu, y Entrar, Esperar y Salir se ven
   seguidos.
2. **En el celular los datos de la tarjeta se partían en cuatro renglones** («Reddit, / mujeres / («baggy / jeans»)»
   contra su valor). En el celular cada dato va con la etiqueta arriba del valor, en una sola columna.
3. **En la ficha la acción iba antes del dato.** «Diseñar con este corte · Baggy →» estaba arriba, antes de la señal.
   Ahora va debajo de «▲ Entrar» y de su porqué: primero el qué y el porqué, después qué hacer. Queda alineado a la
   izquierda en los dos anchos.

Capturas `N/6_recorrido/despues_*`. `probar_demo.js` 8 de 8, y el control de las 130 tarjetas sin fallas.

## 2026-11-24 · Vuelta N: Explorar recuerda que estás sin proyecto

Pedido: «arreglá lo de Explorar sin proyecto».

Quien entraba por «Sólo estoy mirando» llegaba a Explorar y sólo el botón de arriba a la derecha decía que no tenía
proyecto. Ahora, debajo del título, va el mismo aviso que en Mis ciclos sin proyecto: «Estás mirando sin proyecto. Con
uno, cada atributo te dice si entrar, esperar o salir.», con el botón «Crear tu proyecto», que baja al formulario del
home. Con un proyecto activo, el aviso no aparece. Capturas `N/7_sinproyecto/`. `probar_demo.js` 8 de 8.

## 2026-11-24 · El racional, al día con las vueltas M y N

Pedido: «actualizá el racional».

Cambios en `entregas/entrega_4/racional.md` (y el PDF regenerado, 25 páginas):
- **§5 El recorrido**, con los pasos de hoy, en una lista. Agrega que quien sólo mira ve un aviso en Mis ciclos y en
  Explorar.
- **§6 La tabla de pantallas.** Tres filas nuevas (el home, Mis ciclos y Explorar, del 24/11). Las de la entrada,
  Tendencias y El ciclo quedan marcadas «hasta el 24/11», con la pantalla que las reemplaza. La de El brief suma «¿Lo
  viste venir?» y el archivo.
- **§6 Grilla.** El texto decía que no había grilla de columnas «porque dejaría huecos»; ahora cuenta la grilla de
  12/8/4 columnas, por qué 12 y cómo se resolvieron los huecos (filas enteras y «Ver los n»).
- **§8 La pirueta.** Un párrafo nuevo: la cobertura real de años (2012–2021 para el archivo; nada de los 80 ni de los
  90), «¿Lo viste venir?», las piezas de archivo y que los encargos usan 2024 con las 22 opciones completas.
- **La línea de tiempo** del 24/11 suma las vueltas L a N, y la versión dice «24/11 (noche)».

## 2026-11-24 · Vuelta O, punto 2: la última fila de Explorar, cerrada

Pedido: «la última fila queda incompleta y deja un hueco a la derecha. Completala con atributos que tengan foto (en
escritorio y en celular la fila tiene que cerrar justa)».

**La causa.** No faltaban atributos: la cuenta de columnas estaba mal. Cuando la pantalla todavía está oculta, el
navegador devuelve las columnas como «repeat(4, minmax(0px, 1fr))», y contar las palabras de ese texto daba 3. Por eso
Explorar mostraba 3 × 6 = 18 tarjetas en una grilla de 4: cuatro filas y media.

Con el mismo error, los grupos de Mis ciclos mostraban 6 tarjetas en vez de 8 en la compu. Una función, `gridCols()`,
lee el número del `repeat` o cuenta las columnas ya resueltas.

**Ahora.** En la vista corta de Explorar hay 24 tarjetas en la compu (seis filas de 4) y 12 en el celular (seis de 2),
todas con foto. En Mis ciclos, dos filas cerradas por grupo (8 y 4).

La lista completa tiene 65 atributos, así que su última fila no puede cerrar con 4 columnas: ahí quedan neoprene y
espiga, que no tienen foto. Capturas `O/2_filas/`. `probar_demo.js` 8 de 8.

## 2026-11-24 · Vuelta O: el recorrido para el readme, al día

Pedido: «actualizá capturar_recorrido.js con las pantallas nuevas».

`codigo/capturar_recorrido.js` pasa de 12 a 17 pasos, todos con clicks de verdad. Los nuevos:
- el selector del recorrido abierto, con el buscador;
- «¿Lo viste venir?»;
- la pieza de archivo;
- Tu archivo;
- Explorar después de «Sólo estoy mirando».

«¿Lo viste venir?» se juega de verdad, contestando siempre «Bajó», hasta acertar tres seguidas (hasta 300 jugadas): el
premio de la captura no está simulado. En el celular, a la primera corrida no llegó en 60 jugadas, y por eso el tope
subió a 300.

De paso:
- En la curva de «¿Lo viste venir?», «2023» y «2024» se pisaban: ahora no se dibuja un año a menos de tres de otro.
- En el celular los tres botones (Subió, Se quedó, Bajó) van en una sola fila.

El readme muestra los pasos nuevos, y `CLAUDE.md` y `codigo/readme.md` describen el script. Son 33 capturas en
`entregas/entrega_4/recorrido/`. `probar_demo.js` 8 de 8.

## 2026-11-24 · Vuelta O, punto 1: cinco títulos más para el home (sin cambiar)

Pedido: «"Qué corte, qué estampa, qué color, y cuándo" va por buen camino pero no termina de convencer. Probá otras 5 en
esa misma línea (qué diseñar + cuándo), más cortas y con más fuerza. Renderizalas sobre la primera foto… No cambies el
título hasta que elija».

Las cinco, renderizadas sobre la foto verde en `O/1_titulos/lamina_titulos_1400.png` y `_393.png`. El título de la app
no cambió.
1. «Qué diseñar. Y cuándo.» Es la idea pelada, en cuatro palabras, y entra en dos líneas.
2. «El qué y el cuándo de la moda.»
3. «Lo que diseñás, en su momento.»
4. «Qué entra, qué sale y cuándo.»
5. «Diseñá a tiempo.»

Recomendación: la 1. Dice las dos cosas que hace CICLO sin adornos, y el punto antes de «Y cuándo» le da el remate que
tenía la actual con la mitad de largo. La 5 es la más fuerte, pero deja afuera el «qué».

## 2026-11-24 · Vuelta O, punto 3: tres layouts para Mis ciclos (sin implementar)

Pedido: «tiene que mostrar a la vez la info de mi proyecto… y mis tendencias, ordenado y lindo… 3 propuestas
renderizadas a 1400 y 393 px, con la grilla… En cada una incluí o no el "Cuándo picó cada uno" como línea de tiempo por
año… y decime si de verdad suma o es ruido».

Las tres se armaron sobre la app real, con los datos de un proyecto Mujer · Para una marca · Fast fashion y la grilla
superpuesta (`O/3_misciclos/A_*`, `B_*`, `C_*` y la lámina `lamina_misciclos.png`).

**A · Columna lateral.** Los dos gráficos, uno debajo del otro, en las columnas 10–12 y fijos al bajar; Mis tendencias,
de a 3 tarjetas, en las columnas 1–9.
- A favor: las tarjetas aparecen enseguida y los gráficos siguen a la vista.
- En contra: a 293 px los gráficos se aprietan (los años se pisan); en el celular quedan como una tira que se desliza
  de costado.

**B · Apilados, a todo el ancho, compactos.** Gana y Pierde uno debajo del otro, a 1.246 px y 110 de alto, y debajo la
línea de tiempo «Cuándo picó cada uno»: un punto por atributo en el año de su máximo, del color de su señal.
- A favor: los gráficos se leen mejor que en ningún otro layout.
- En contra: las tarjetas bajan unos 400 px respecto de C.

**C · Sin gráficos grandes.** Una línea, «29 ganan terreno, 32 lo pierden · búsqueda mundial 2022→2024 · Ver el
gráfico», que despliega los dos gráficos. En cada tarjeta, una mini barra de −50 a +50 con su número, en lugar de la fila
«Búsqueda 2022→2024».
- A favor: es lo más limpio, y el dato de cada atributo vive en su tarjeta.
- En contra: la foto de conjunto (qué se mueve más) queda detrás de un click.

**«Cuándo picó cada uno»: es ruido en Mis ciclos.** En la propuesta B se ve por qué:
- 26 de los 65 atributos tienen su máximo en 2010, que es el primer año de la serie corregida, así que la
  columna más alta es un efecto del arranque de la serie y no un dato de moda;
- el año del pico ya está adentro de la señal de cada tarjeta;
- no ayuda a decidir qué diseñar ahora.

Sumaría en la ficha de un atributo o en Explorar, donde se mira la historia.

**Recomendación: C**, con el desplegable abierto por defecto la primera vez. Es la que mejor resuelve «mi proyecto + mis
tendencias», con la grilla de 4 intacta y sin gráficos apretados.

## 2026-11-24 · Vuelta O: el layout C de Mis ciclos y el título 1

Pedido: «implementá la C y poné el título 1».

**El título.** El home dice «Qué diseñar. Y cuándo.».

**Mis ciclos, layout C.**
- Arriba quedan el proyecto y una línea: «29 ganan terreno, 32 lo pierden · búsqueda mundial 2022→2024 · Ver el
  gráfico». La línea despliega los dos gráficos de siempre, con la línea de la fuente.
- La primera vez que alguien entra a Mis ciclos el gráfico está abierto, así ve qué se mueve. Después queda cerrado, o
  como lo haya dejado la persona, también al cambiar el ancho de la ventana.
- Cada tarjeta trae una mini barra de búsqueda 2022→2024: verde a la derecha si ganó y roja a la izquierda si perdió,
  hasta ±50, con su número y la ficha de fuente al pasar el mouse. Reemplaza la fila «Búsqueda 2022→2024».
- El orden por señal, las dos filas por grupo y el pie de cada tarjeta no cambian.

Un tropiezo en el camino: la app pinta Mis ciclos por detrás al arrancar, así que «primera visita» se marcaba antes de que
la persona entrara. Ahora la marca se guarda al mostrar Mis ciclos, y si el gráfico está abierto se decide una vez por
carga.

Los textos al día: el readme, el racional (el recorrido, la tabla y la línea de tiempo) y `CLAUDE.md`. Capturas
`P/despues_*`. `probar_demo.js` 8 de 8 y el control de las 130 tarjetas sin fallas.

## 2026-11-24 · Vuelta P: otro recorrido como usuaria

Pedido: «hacé otro recorrido como usuaria y arreglá lo que trabe».

Dos recorridos completos, como la diseñadora de fast fashion y como alguien que sólo ama la moda, en la compu y en el
celular (`Q/antes/`). Lo que trababa:
1. **Diseñar en el celular.** «Paso 4 de 9» se iba de la pantalla al desplazar la tira de pasos, y quedaba sólo «Tipo
   03 Corte 04 Tiro…» cortado: no se sabía en qué paso estabas. Ahora «Paso n de 9» queda fijo a la izquierda y los
   pasos se deslizan por debajo.
2. **La «?» de Explorar** flotaba encima de la foto de la cuarta tarjeta, en los dos anchos. Ahora va arriba de la
   grilla, sobre la línea.
3. **Las tarjetas de Explorar en el celular** apilaban «2024 / último pico / ahora / desde el pico / 7 años / entre
   picos» en seis renglones. Ahora son tres columnas (número arriba, etiqueta abajo) y la tarjeta mide la mitad.
4. **El brief.** La bajada decía «Te llega un encargo…» también en «¿Lo viste venir?». Ahora cambia con la pestaña.

Capturas en `Q/despues/`. `probar_demo.js` 8 de 8, las 130 tarjetas sin fallas y «¿Lo viste venir?» con su premio sin
errores.

## 2026-11-24 · El racional y el recorrido, al día con la vuelta P

Pedido: «actualizá el racional y capturar_recorrido.js».

- **Racional, §6.** Un párrafo nuevo: «Cómo se probó: recorridos como usuaria». Explica qué se recorrió, con qué
  criterios, ejemplos de lo arreglado y que no reemplaza una prueba con diseñadores reales. La línea de tiempo dice
  «vueltas L a P» y «tres rondas de recorridos». PDF regenerado.
- **`capturar_recorrido.js`.** El comentario está al día. El paso 5 cierra el gráfico de Mis ciclos antes de capturar
  Mis tendencias, como queda desde la segunda visita; el paso 4 lo muestra abierto, como en la primera. Capturas
  regeneradas en `entregas/entrega_4/recorrido/`.

## 2026-11-24 · Vuelta Q: otro recorrido como usuaria

Pedido: «hacé otro recorrido como usuaria y arreglá lo que trabe».

Los dos recorridos de siempre (fast fashion y quien sólo ama la moda), en la compu y en el celular (`R/antes/`). Lo que
trababa:
1. **Diseñar mostraba un nombre interno.** Tiro bajo, un dato prestado, decía «De y2k, etapa en ascenso»: el nombre
   del grupo del modelo pasado a minúsculas. Ahora una sigla queda como sigla: «De Y2K».
2. **La ficha en el celular.** Los cuatro datos iban a 22 px y «mujeres («baggy jeans»): +43 puntos» ocupaba tres
   renglones. Ahora van a 17 px, en dos.
3. **Las cifras de Explorar en el celular.** «13 años» se partía en dos renglones y desalineaba la fila. Ahora no se
   corta.

En el camino:
- `capturar_recorrido.js` se colgaba esperando que la red quedara quieta («networkidle»), con las fotos de Vogue
  tardando. Ahora espera la carga de la página, con más margen.
- Una corrida en paralelo con el recorrido de las usuarias había dejado el recorrido del readme con 15 capturas. Ya está
  completo de nuevo: 33.
- Un comentario `//` al final de un renglón se comió una llave y rompió el script de la app unos minutos. Se vio enseguida
  y se corrigió. Regla: nunca dejar un comentario `//` en un renglón que sigue con código.

Capturas `R/despues/`. `probar_demo.js` 8 de 8.

## 2026-11-24 · Vuelta S, punto 1: Mis ciclos, gráficos y Mis tendencias juntos

Pedido: «Sacá el botón de ocultar el gráfico… Columna izquierda angosta (≈ 1/3), sticky: arriba el proyecto… y debajo
GANA TERRENO y PIERDE TERRENO, uno debajo del otro… Columna derecha (≈ 2/3): MIS TENDENCIAS… Que vayan de la mano: al
pasar el mouse por una tarjeta se resalta su línea… al pasar por una línea se resalta su tarjeta… Celular: los dos
gráficos compactos arriba, en un carrusel horizontal… Tocar una tarjeta resalta su línea».

**Compu (≥1000 px).** Dos columnas de la grilla:
- A la izquierda, 4 columnas, fijas al bajar: el proyecto (nombre · público · vínculo · tipo · Editar), «Gana terreno» y
  «Pierde terreno» uno debajo del otro (150 px de alto) y una línea de fuente (el resto en la ⓘ).
- A la derecha, 8 columnas: Mis tendencias de a 3 tarjetas por fila, dos filas por grupo.
- Sin desplegable ni «Ocultar el gráfico».

**De la mano (`mcFoco`).**
- Al pasar por una tarjeta, su línea se engrosa y las demás se apagan.
- Si el atributo no está entre los cinco del gráfico (son 10 líneas para 65 tarjetas), su línea se suma, en negro y con
  su nombre, mientras dura el foco. Así toda tarjeta tiene su línea.
- Al pasar por una línea se marca su tarjeta, con un contorno azul.
- Un click en la línea o en la tarjeta abre la ficha. Cada línea lleva el mismo nombre que su tarjeta.

**Celular.** Los dos gráficos van en un carrusel de dos (Gana / Pierde) que queda fijo arriba mientras se bajan las
tarjetas. El primer toque en una tarjeta resalta su línea y lleva el carrusel al gráfico que corresponde; el segundo
toque, o «Ver la ficha →», abre la ficha.

**Tableta.** Los dos gráficos lado a lado arriba, y las tarjetas debajo.

«Cuándo picó cada uno» queda afuera. La variante con los dos gráficos a todo el ancho no hizo falta: el layout lateral
funciona en la práctica. Capturas en `S/1_misciclos/`:
- `lateral_1400` y `_393`;
- `lateral_hover_tarjeta_1400`;
- `lateral_hover_tarjeta_sin_linea_1400` (Merino suma su línea);
- `lateral_hover_linea_1400`;
- `lateral_toque_tarjeta_393` y `lateral_carrusel_pierde_393`.

## 2026-11-24 · Vuelta S, punto 2: el texto de relleno, pantalla por pantalla

Pedido: «sacá cada frase que no explique un dato ni ayude a decidir. Pasame la lista de lo que sacaste (antes →
después)».

Se leyó todo el texto visible de cada pantalla con un script (home, Mis ciclos, Explorar, la ficha, Diseñar, Preguntar,
El brief, Acerca de, Mi cuenta).

**Explorar**
- «Cualquier género, cualquier mercado: los 65 atributos, sin tu proyecto y sin señal.» → «Todos los públicos y
  mercados, sin filtro.»
- «Explorar muestra los datos de todos, sin señal: no sabe para quién diseñás. Ver jeans baggy para «Invierno 25»» →
  «Ver jeans baggy para «Invierno 25» →».
- Sin proyecto: «… Creá tu proyecto para ver qué te conviene.» → «Creá tu proyecto para ver tu señal.»

**«Cómo se lee», en Explorar y en la ficha**
- «Sale de un K-means: un algoritmo que agrupa a los 17 atributos con pasarela y búsqueda según cuánto aparecen y cuánto
  se buscan hoy, y le pone a cada grupo el nombre de la etapa más parecida. Dice dónde está, no adónde va.» → «Un K-means
  agrupa los 17 atributos con pasarela y búsqueda. Dice dónde está, no adónde va.»
- «Este atributo no entra al K-means (no tiene pasarela y búsqueda a la vez), así que no tiene etapa: la señal sale de
  cuánto ganó o perdió en la búsqueda de 2022 a 2024.» → «No entra al K-means (le falta pasarela o búsqueda): la señal
  sale de la búsqueda 2022→2024.»
- «no es un pronóstico: es el cono, cuánto se movió de verdad la búsqueda, a cada distancia, en los 224 tramos de nuestra
  propia historia. Muestra la escala de lo posible.» → «No es un pronóstico: es cuánto se movió la búsqueda en 224 casos
  parecidos.»
- «Con menos de tres capas no hay punteado: cada capa va en su franja, sólo con lo medido. Cuando aparece, …» → «Con
  menos de tres capas no hay punteado.»
- «Es el año en que más apareció o se buscó ese atributo en esa fuente (búsqueda: 2004–2024; Reddit: 2012–2025). No
  compara un atributo con otro.» → «El año en que más apareció o se buscó en esa fuente. No compara un atributo con otro.»

**La ficha**
- «Cada curva es un índice de 0 a 100 de su propio máximo. Reddit: sólo el foro de mujeres, porque tu proyecto es de
  mujer. Google y Vogue no separan por género.» → «Índice 0–100 de su propio máximo. Reddit: sólo el foro de mujeres;
  Google y Vogue no separan por género.»
- «Ver jeans baggy en Explorar ciclos: los mismos datos para todos, sin tu proyecto.» → «Ver jeans baggy en Explorar →»

**Diseñar**
- «Diseñando con Baggy (corte), desde Mis ciclos. Sólo te preguntamos lo que falta.» → «Diseñando con Baggy (corte),
  desde Mis ciclos.»
- «Cada material, con un look de Vogue Runway que lo muestra (elegido con CLIP y revisado a ojo) y su textura dibujada en
  la esquina; sin un look que lo muestre, sólo la textura. Con serie medida sólo hay cuero y gamuza; el resto se elige
  por diseño.» → «Con serie medida sólo hay cuero y gamuza; el resto se elige por diseño.»

**Home, «Creá tu proyecto»**
- «Sin servidor: nadie más lo ve.» → (fuera; ya dice «Se guarda en tu navegador»).

**Mi cuenta**
- «Tu nombre, tu email y tus proyectos están sólo en este navegador. No hay servidor.» → «Se guarda sólo en este
  navegador.»

**Lo que quedó, y por qué**
- Las tres líneas de las opciones del formulario: dicen qué cambia cada respuesta.
- Las fuentes del home y la regla de El brief: explican un dato o una regla.
- La línea del modelo en Preguntar: es transparencia que pidió la devolución.
- Las notas de datos de Diseñar (tiro, estampa, CLIP): dicen de dónde sale cada número.
- Los «?»: ya están ocultos hasta que se tocan.

`probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-24 · Vuelta S, punto 3: otro recorrido como usuaria

Pedido: «hacé otro recorrido como usuaria y arreglá lo que trabe».

Los dos recorridos, sobre la versión con la columna lateral y sin el texto de relleno (`S/3_recorrido/`). No apareció
ninguna traba grande:
- el vínculo tarjeta–línea funciona con mouse y con toque;
- el carrusel del celular queda fijo;
- la ficha se lee en el celular.

Un detalle sí: en el recorrido de Explorar, al sacar «Explorar muestra los datos de todos…», el link «Creá tu proyecto
para ver tu señal.» quedó solo, suelto en una tercera columna a la derecha. Ahora va debajo de los datos, y los dos datos
(etapa y búsqueda) van de a 4 columnas, no de punta a punta. Captura `S/3_recorrido/despues_explorar_recorrido_1400.png`.
`probar_demo.js` 8 de 8.

## 2026-11-29 · Vuelta R (último ajuste antes de presentar), punto 1: la columna lateral de Mis ciclos, completa

Pedido: «Termina a unos 600 px y abajo queda un hueco blanco de 300 px o más… Queda sticky, pero la columna tiene que
quedar completa… la columna pasa a ocupar el alto de la pantalla y se convierte en la brújula de la lista».

**Antes** (medido con un script, con la columna fija al bajar), el hueco bajo la columna era de 208 px en 1280×800, 325
en 1440×900 y 505 en 1920×1080.

**Ahora** la columna mide el alto de la pantalla (`height: calc(100vh − 88px)`, flex en columna) y tiene tres bloques:
- **A · Gana / Pierde:** sin cambios.
- **B · En foco:** la línea 2016→2024 de una sola tarjeta, con su nombre, su señal, su etapa y el +N, en el mismo
  estilo que Gana/Pierde.
  - Por defecto muestra la primera tarjeta del grupo que está en pantalla.
  - Cambia con el hover o con el foco de teclado sobre cualquiera de las 65 tarjetas. Antes sólo se iluminaban las del
    top 5.
  - Un click abre la ficha.
  - Ocupa el alto que sobra y su gráfico se estira (entre 110 y 340 px).
- **C · Tu proyecto en 65:** una barra apilada Entrar / Esperar / Salir con las cuentas y los colores de la señal.
  - Cada segmento y cada texto baja a su grupo.
  - Un scrollspy (IntersectionObserver sobre los grupos) marca el grupo que está en pantalla.
  - Va pegada al piso de la columna.

**Si no entra todo**, se va primero B, nunca aparece un scroll dentro de la columna, y Gana/Pierde crecen hasta llenar
el lugar. En 1280×800 pasa eso.

Verificado: la columna termina 16 px antes del borde de la pantalla, sin scroll interno, en 1280×800, 1440×900 y
1920×1080.

**Celular:** arriba del carrusel hay dos pestañas, «Gana · Pierde», que marcan cuál se ve y se pueden tocar. El ancho
del gráfico ahora es el del panel, y las etiquetas ya no se cortan. La tableta no cambia.

En la compu, el foco de una tarjeta fuera del top 5 ya no agrega su línea a Gana/Pierde: para eso está «En foco». En el
celular, que no tiene «En foco», sí la sigue agregando.

Capturas en `diseno/rediseno_2026-11-24/R/1_columna/`: `antes_*` y `despues_*` en las tres pantallas y en el celular,
el hover, el click en «Salir» y las pestañas. `probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-29 · Vuelta R, punto 2: Explorar, que se note que el recorrido se cambia

Pedido: «no se entiende que se puede cambiar de atributo… que se lea como un selector ("Jeans baggy ▾ Cambiar"), que
esté a la vista arriba del gráfico y que tenga un estado de hover claro. Si hace falta, sumar debajo "Probá también:"
con 3 o 4 atributos cercanos».

- Al lado del nombre (que ya era el selector, azul y con ⌄) va un botón «Cambiar»: una píldora azul de contorno que se
  llena con el hover o el foco. Abre el mismo panel con buscador. El nombre también marca el hover con un fondo azul
  claro.
- Debajo, en su propia fila: «Probá también:» con 3 o 4 atributos de la misma categoría, como chips (por ejemplo, para
  Jeans baggy: Jeans rectos, Jeans skinny, Buzo y Cargo). Si la categoría tiene menos de 3, se completa con su familia
  (Cortes y prendas, Materiales, Estampas, Detalles), sólo con atributos que tienen foto. Un toque cambia el recorrido.
- Revisado en la compu y en el celular (`R/2_explorar/rec_antes_*`, `rec_despues_*`, `rec_hover_1440`).

De paso, un error de CSS mío. En las reglas con dos selectores separados por coma, el refuerzo de especificidad
(`:not(#g1)…`) quedaba sólo en el segundo, y el primero (`:hover`) perdía. Pasaba en el hover de «Cambiar», de los chips
y de la barra «Tu proyecto en 65». Corregido en las cuatro reglas.

`probar_demo.js` 8 de 8 en los dos anchos.

## 2026-11-29 · Vuelta R, punto 3: recorrido como usuaria, qué no se entiende para tocar

Pedido: «recorrer la app de punta a punta dos veces: como diseñadora de una marca de fast fashion y como diseñadora
independiente que entra por primera vez y no sabe qué es un K-means… anotar lo que no se entiende que es clickeable, lo
que es clickeable y no lo parece, y lo que parece clickeable y no hace nada… arreglar los 5 más graves».

**Cómo se revisó**
- `codigo/capturar_recorrido.js`: el recorrido de fast fashion y la rama «por mi cuenta», 33 capturas.
- Un proyecto de prueba Taller · Mujer · Por mi cuenta · De autor, para la diseñadora independiente.
- Un script que recorre las nueve pantallas y lista tres cosas: elementos con cursor de mano que no son links ni
  botones; links o botones que no muestran la mano; texto azul o subrayado que no hace nada.

De paso: el script del recorrido todavía intentaba cerrar el desplegable de Mis ciclos, que ya no existe desde la vuelta
S, y se cortaba en el paso 4. Como borra las capturas viejas al empezar, el readme se había quedado sin recorrido.
Corregido y regenerado (33).

**La lista, de lo más grave a lo menos**
1. *Clickeable y no lo parece:* los botones secundarios (`.btn-sec`: «Ver los 20 de Entrar», «Editar», «Nuevo
   proyecto», «Otra casa») no mostraban la mano. **Arreglado:** todo botón habilitado muestra la mano y uno
   deshabilitado, la flecha.
2. *Clickeable y no lo parece:* la leyenda del recorrido (Pasarela, Búsqueda, Reddit…) aísla una capa al tocarla, pero
   era texto plano. **Arreglado:** ahora es una píldora con borde que se oscurece con el hover y queda marcada cuando
   está activa.
3. *Parece clickeable y no hace nada:* en Diseñar, los pasos que todavía no se pueden usar se veían como píldoras.
   **Arreglado:** sin borde ni fondo, con la flecha y un poco más claros.
4. *No se entiende que es clickeable:* «En foco», en Mis ciclos, abre la ficha, pero nada lo decía. **Arreglado:** su
   línea de datos termina en «Ver la ficha →», en azul subrayado.
5. *Clickeable y no lo parece:* los nombres de Gana / Pierde abren la ficha, pero sólo cambiaba la línea. **Arreglado:**
   al pasar, el nombre se subraya en azul.

**Pendientes, anotados**
6. Para la diseñadora independiente, «Sin etapa: no entra al K-means» (en el recorrido de Satén y en la ficha) sigue
   siendo jerga. Haría falta algo como «Sin etapa: le falta pasarela o búsqueda».
7. Los números con fuente (cursor de ayuda y subrayado punteado al pasar) no dicen que al tocarlos en el celular se
   abre su ficha de fuente.
8. Las líneas del gráfico se pueden tocar en toda su extensión, pero en el celular una línea fina es un blanco chico.
   Las tarjetas son el camino principal.
9. En «Tu proyecto en 65», los segmentos de la barra son links sin texto. Lo resuelve la fila de texto de abajo, pero
   un lector de pantalla depende del `aria-label`.
10. La ⓘ de la línea de fuente es chica (16 px) para tocar en el celular.

Capturas `R/3_affordance/despues_*`. `probar_demo.js` 8 de 8.

## 2026-11-29 · Vuelta R, punto 4: los mails de «Run failed»

Pedido: «Llegan todo el tiempo mails de que falla "Publicar la app"… Sospecho de `cancel-in-progress: true`».

**La causa real no era la cancelación.** De las últimas 15 corridas fallaron 6, y ninguna figura como «cancelled». En
todas las que fallaron (`gh run view --log-failed`):
- `upload-pages-artifact` sube el paquete bien: «Artifact github-pages.zip successfully finalized».
- Medio segundo después, `deploy-pages` no lo encuentra: «Fetching artifact metadata failed… No artifacts named
  "github-pages" were found for this workflow run».

Es una carrera con la API de artifacts de GitHub: el deploy pedía el paquete en el mismo job, apenas subido, y a veces
todavía no estaba visible.

**El arreglo** (`.github/workflows/publicar_app.yml`), como la plantilla oficial de Pages:
- dos jobs, «subir» y «publicar» (`needs: subir`), así el deploy arranca cuando el paquete ya terminó de registrarse;
- `cancel-in-progress: false`, que es lo que GitHub recomienda para Pages, aunque no era la causa.

Las 4 corridas posteriores salieron bien. No hace falta tocar nada en la web (Settings → Pages ya publica con GitHub
Actions).

## 2026-11-29 · Vuelta R, punto 5: las fotos que vienen de afuera

Pedido: «Contá cuántas imágenes de la app vienen de afuera y fijate si cargan desde la URL publicada… decime cuántas son
y cuánto pesarían en `app/fotos/`».

- **En las pantallas de hoy, 542 fotos distintas** se cargan de `assets.vogue.com`: las tarjetas (`FOTO_ATR`, 116), las
  opciones de Diseñar, los encargos y el archivo de El brief, el home, Preguntar y las referencias de Diseñar.
- Hay otras 179 en `GATE_FOTOS`, la entrada vieja de tres preguntas, que no se muestra desde el 24/11.
- Aparte, «Preguntale a CICLO» muestra looks parecidos sacados del índice de **14.000** looks: esas no se pueden
  empaquetar todas.
- **Peso estimado:** 113 KB por foto en promedio a 640 px (muestra de 30, todas con respuesta 200), así que unos
  **60 MB** para las 542. Es más que el límite de 16 MB por archivo de un artifact, pero entra en Pages y en Netlify.
  Achicadas a 400 px y en WebP serían bastante menos, pero no lo medí.
- **Cargan desde la URL publicada:** la misma foto respondió 200 (145 KB) pedida con referer
  `felipeberney-boop.github.io/ciclo/` y con referer `ciclo-udesa.netlify.app`.
- No se bajó nada. Si el martes la red de la facu bloquea Vogue, las tarjetas quedan como cajas grises, con el nombre y
  los datos, y la app sigue funcionando.

## 2026-11-29 · Vuelta T, punto 1: «Tu ventana» en lugar de «En foco» y «Tu proyecto en 65»

Pedido: «La barra Entrar / Esperar / Salir no aporta: repite los títulos de los grupos… "En foco" tampoco alcanza…
Lo que falta es información que dependa del proyecto… "En foco" pasa a ser "Tu ventana"… la línea de la tarjeta en
foco, más el cono medido (CONO) estirado hasta el año de la ventana del perfil».

- **Sale «Tu proyecto en 65»** (la barra, su HTML y su función). El observador de los grupos queda, pero sólo para elegir
  la tarjeta por defecto (la primera del grupo que está en pantalla); ya no marca nada.
- **«Tu ventana»**, de arriba hacia abajo:
  - la línea del sector, sacada de `PERFIL`: «Fast fashion · producís en 6 semanas · decidís para 2026 · como Zara, H&M,
    Shein»; para el diseñador emergente, «… decidís para 2030 · colección propia»;
  - el nombre de la tarjeta en foco, con su señal y «Ver la ficha →»;
  - el gráfico: la búsqueda de Google (la misma serie que Gana/Pierde) de 2016 a 2024 en línea llena y, desde 2024
    (`ANIO_G`) hasta `PERFIL.hasta`, el cono, con la franja 20–80 más marcada, la 5–95 más clara y la mediana punteada;
    una marca «hoy» y otra «tu ventana · 2026». Es la misma cuenta que el punteado de la ficha (`recSeries`: base +
    percentil de `CONO[h]`, recortado a 0–100); `h` es `PERFIL[cliente].h`, 2 para fast fashion y 6 para el diseñador
    emergente;
  - una oración con números a la distancia de la ventana: «En 2026, 6 de cada 10 casos parecidos quedaron entre 23 y 49.
    Que suba desde hoy: 4 de cada 10.» (Tweed, fast fashion). El 6 de cada 10 es la franja 20–80. La probabilidad de
    subir sale de dónde cae el cambio 0 entre los dos percentiles que lo encierran, interpolando en línea recta: es una
    interpolación, no un percentil medido, y así lo dice el código;
  - el pie: «No es un pronóstico: es cuánto se movió la búsqueda en 224 casos parecidos.»
- **Lo mismo cambia con el sector.** Para Tweed, fast fashion ve un cono corto hasta 2026 (entre 23 y 49) y el diseñador
  emergente uno largo hasta 2030 (entre 11 y 66). La probabilidad de subir da 4 de cada 10 en los dos, porque la mediana
  del cono es apenas negativa a 2 y a 6 años (−3,6 y −8,1).
- **Ojo, alguien lo va a preguntar:** el cono mide la búsqueda de Google, así que «Tu ventana» lo dibuja para las 65
  tarjetas, también las que tienen menos de tres capas. La ficha, en cambio, sólo dibuja el punteado con tres capas o
  más (con una o dos muestra cada capa en su franja). No es una contradicción: acá hay una sola serie, la búsqueda, y el
  cono se midió justamente sobre ella.
- **Alto.**
  - El bloque ocupa lo que dejó la barra y su gráfico se estira hasta 320 px.
  - Si al gráfico le quedan menos de 100 px, se va el bloque entero, nunca aparece un scroll interno, y los gráficos de
    arriba crecen. Pasa en 1280×800.
  - En 1440×900 y 1920×1080 la columna llega al piso sin hueco.
- **Celular:** es la tercera pestaña del carrusel, «Gana · Pierde · Tu ventana», más compacta (gráfico de 110 px, la
  línea del sector en un renglón) para que el carrusel fijo no tape las tarjetas.

Capturas en `diseno/rediseno_2026-11-24/T/`, antes y después, para fast fashion y diseñador emergente en 1280×800,
1440×900, 1920×1080 y 393 (con la pestaña «Tu ventana»). `probar_demo.js` 8 de 8.

## 2026-11-29 · Vuelta T, punto 2: por qué Gana / Pierde y Entrar / Esperar / Salir no suman lo mismo

Pedido: «Un profesor va a preguntar por qué ganan 29 pero entran 24… Agregar una línea chica debajo de los gráficos de
Gana/Pierde… (Ajustá la redacción a cómo se calcula de verdad la señal: revisalo en el código antes de escribirla.)»

- **Lo revisé en `señal()` y la redacción propuesta no era correcta: Reddit no entra en la señal.** La señal de una
  tarjeta de Mis ciclos sale de dos caminos:
  - los 13 de 65 atributos que están en el K-means (tienen pasarela) usan la etapa del ciclo cruzada con el tipo de
    marca (`CONSEJO[cliente][etapa]`);
  - los otros 52 usan Google 2022→2024 con un margen de ±3 puntos (más de +3 entra, menos de −3 sale, en el medio espera).
  - Reddit se muestra en la tarjeta («Reddit, mujeres −12 puntos») pero no decide nada.
  - Gana / Pierde, en cambio, cuenta sólo el signo de Google, sin margen.
- **Línea nueva** debajo de la fuente de los gráficos: «Gana / Pierde mira sólo Google. La señal suma la etapa del
  K-means (13 atributos) y tu tipo de marca: por eso las cuentas no coinciden.»
- **Para que «Tu ventana» siga entrando en 1440×900** con esa línea, los gráficos de Gana / Pierde bajan de 150 a 130 px
  en la compu. Las etiquetas se juntan hasta 22 px (antes, 28 fijos) para que cinco nombres entren en ese alto.
- **Arreglo de paso:** cuando «Tu ventana» no entraba una vez, Gana / Pierde crecían y ya no volvían a su alto, así que
  el bloque no volvía a aparecer. Ahora vuelven a su alto base antes de medir.

## 2026-11-29 · Vuelta T, punto 3: el nombre del proyecto no se corta adentro de una opción

Pedido: «`PROYECTO Verano 27 · Mujer · Para una marca · Fast fashion` parte "Fast / fashion" en dos renglones en 1440.
Que no se corte adentro de una opción».

- `pyResumen()` devuelve cada opción en un `<span class="pyp">` con `white-space:nowrap`, y el nombre del proyecto
  también. El renglón se parte sólo entre opciones: en 1440 queda «Verano 27 · Mujer · Para una marca ·» y abajo
  «Fast fashion».
- Vale en los tres lugares donde aparece: la línea de Mis ciclos, el perfil de un link y la lista de proyectos de Tu
  cuenta. El nombre que escribe la persona sigue pasando por `pyEsc`.

## 2026-11-29 · Vuelta T, punto 4: plan B de las fotos para el martes (sin subir nada)

Pedido: «armar `codigo/bajar_fotos_offline.js`, que baje sólo las fotos de las pantallas de la demo… a
`app/fotos_offline/`, achicadas a 480 px. Esa carpeta va al `.gitignore`… Sumar un modo `?offline=1`… No correr el
script: dejame el comando escrito en el readme».

- **El script, sin correrlo.** Lo probé importando su función de extracción, que no baja nada, y con un pedido de
  cabecera para confirmar que el CDN de Vogue acepta `w_480`: devuelve 57 KB por foto. Por eso no hace falta achicar en
  la compu, se pide ya a 480 px. No usa dependencias (Node 18 o más), hace 3 intentos por foto y sigue desde donde quedó.
- **Qué fotos.** Comparé lo que extrae con lo que la app pide de verdad, recorriendo todas las pantallas con Vogue
  bloqueado, hasta que no faltó ninguna. Queda en 1.138 fotos, unos 44 MB:
  - DIS 395, FOTO_ATR 109, GATE_FOTOS 172, los briefs 13 y el archivo 14 de El brief, a 480 px;
  - los cinco ejemplos de Preguntar (`QEJ`);
  - los 600 primeros looks de la pared de Acerca de, a 160 px. La pared los elige con una semilla fija, así que son
    siempre los mismos; en 1440×900 muestra 340.
- **Corrección a la vuelta R.** Ahí dije que las 179 de `GATE_FOTOS` eran de la entrada vieja y no se mostraban. No es
  así: la app todavía usa parte de esas fotos (fotos por público), y el recorrido las pidió.
- **`?offline=1`.**
  - Todas las fotos generadas pasan por `vogueFoto()`. Con el modo, esa función devuelve
    `fotos_offline/<id>__<archivo>` si la clave está en `app/fotos_offline/indice.json`, que se lee al arrancar.
  - Las cinco del home, que están escritas en el HTML, se reescriben al cargar.
  - Lo que no está en la carpeta se sigue pidiendo a Vogue. Sin `?offline=1`, nada cambia.
  - Lo probé con una carpeta falsa (copias de una captura local, borradas después) y Vogue bloqueado: el home y las
    tarjetas cargan de la carpeta.
- **No se publica.** `app/fotos_offline/` está en `.gitignore`. El riesgo es Netlify: su deploy sube `app/` desde el
  disco sin mirar `.gitignore`. Está avisado en el readme, en el script y en CLAUDE.md, y los deploys de acá en adelante
  la excluyen.
- **Sigue dependiendo de la red:** las tipografías (Google Fonts, sin red cae a las del sistema) y los looks parecidos
  de Preguntar a una foto subida.

## 2026-11-29 · Vuelta U, parte 1: Mis ciclos cumple la sección D de la devolución

Pedido: «Releé entregas/entrega_4/devolucion.md, sección D… (1) explicar en la pantalla qué son los puntos, (2) que
cada gráfico tenga su conclusión escrita en una frase, (3) que "Cuándo picó cada uno" sea una línea de tiempo de verdad,
con años en el eje. "Tu ventana"… no sirve: el gráfico es chico y el cono no se lee. Sale de la columna (el cono sigue
estando en la ficha).»

- **Una conclusión sobre cada gráfico**, calculada con GREL (`mcConclusion`). Toma el que más gana o pierde y sus
  valores de 2022 y 2024: «Lo que más gana es Jeans baggy: en dos años pasó de la mitad de su máximo a su máximo.» /
  «Lo que más pierde es Blusa: bajó 31 puntos en dos años, de 98 a 67.»
- **«Cómo se lee», abierto** (`mcComoSeLee`), en lugar de la línea «+50 = subió 50 puntos».
  - Verifiqué GREL en `codigo/pegar_lotes_trends.py` y `codigo/regrupar_jeans.py`: es el promedio anual de Google Trends
    de cada término (todo el mundo), dividido cada año por la **mediana de 16 búsquedas de moda de referencia**, y
    llevado a 100 en su año más fuerte entre 2010 y 2024. En las 65 series el máximo de 2010 a 2024 da 100.
  - El texto dice eso. El ejemplo y la comparación se calculan: «+50: en 2022 estaba en 50 y en 2024 llegó a 100,
    duplicó su peso. No compara atributos: Jeans baggy +50 no quiere decir que se busque más que Gamuza +29.»
  - **El tooltip (i) estaba mal:** decía «100 es el año más buscado de cada atributo desde 2004». Ahora dice 2010–2024
    y nombra la mediana de 16.
  - La línea de por qué no coinciden las cuentas (vuelta T) quedó adentro del bloque.
- **«Cuándo picó cada uno · tus tendencias en el tiempo»**, en el lugar de «Tu ventana» (`mcTiempo*`).
  - Tres filas, Entrar / Esperar (Explorar si es por tu cuenta) / Salir, con su color de señal. Hay un punto por
    atributo del proyecto en el año de su pico (`tvMaxAnio`). Los del mismo año se acomodan en una grilla chica sin
    taparse, con el paso más grande que entra.
  - El eje va de 2010 a `PERFIL[cliente].hasta`, con los años escritos. Después de 2024 está la franja
    «tu ventana · Fast fashion · hasta 2026», sin puntos.
  - **El ejemplo del pedido no era cierto con los datos.** «20 de 24 picaron en 2023 o 2024»: son 5 de 24 para fast
    fashion (3 de 20 para el diseñador emergente). La frase se calcula: «De tus 24 para entrar, 5 picaron en 2023 o
    2024: están en su punto más alto ahora. De los 29 para salir, la mitad picó en 2012 o antes.» Uso la mediana y no
    el promedio, por lo que sigue.
  - **El primer año dice «≤2010».** GREL empieza en 2010, así que un pico ahí puede ser de antes: 9 de Entrar y 11 de
    Salir caen en 2010. El tooltip de esos puntos dice «pico en 2010 o antes».
  - Pasar por un punto (o tocarlo, en el celular) muestra el nombre, el año y «Ver la ficha →»; un click abre la ficha.
    Pasar por una tarjeta agranda su punto y muestra lo mismo (`mcFoco` → `mcTiempoFoco`).
  - El pie es el pedido, tal cual.
- **Tamaño. La regla de la vuelta R no alcanzaba y la cambié.**
  - Con las conclusiones y «Cómo se lee», la columna tiene mucho más texto. En 1440×900, aun con Gana / Pierde en 86 px,
    al gráfico le quedaban 60 px.
  - Primero se compacta: Gana / Pierde bajan hasta 100 px y pasan a cuatro líneas.
  - Si aun así no entra (1280×800 y 1440×900), la columna **no esconde el bloque ni hace scroll adentro**: se vuelve
    más alta que la pantalla y se pega por abajo (sticky con `top` negativo). Baja con la página hasta que se ve su
    final y ahí queda fija, sin hueco.
  - En 1920×1080 todo entra en la pantalla y el gráfico se estira.
- **Celular:** el carrusel queda «Gana · Pierde · En el tiempo». «Cómo se lee» va afuera del carrusel (que es sticky),
  debajo, para no tapar las tarjetas.
- Sale el código de «Tu ventana» (vuelta T) y el observador de grupos de la vuelta R. Las funciones `mcEnFoco`,
  `mcAjustarLado` y `mcEspiar` ya no existen.

Capturas en `diseno/rediseno_2026-11-24/U/`. Hay antes y después, en fast fashion y diseñador emergente, en 1280×800,
1440×900 y 1920×1080 (con la página arriba, abajo y con hover) y en 393 (con la pestaña «En el tiempo»).
`comparacion_fast_vs_autor.png` las pone una al lado de la otra. `probar_demo.js` da 8 de 8 en la compu y en el celular.

## 2026-11-29 · Vuelta U, parte 2: la presentación del martes

Pedido: «La presentación (app/presentacion/) y el guion (entregas/entrega_4/guion_demo.md) son del 16/11… describen las
tres preguntas de entrada, "Cambiar perfil" y la clave de Groq pegada a mano, y nada de eso existe más.»

- **`entregas/entrega_final/guion_demo.md`**: los 15 minutos con tiempos por bloque.
  - Incluye «Antes de entrar» y la tabla «nos dijeron → lo que hicimos», sacada de `devolucion.md` y de las vueltas K a U.
  - Sigue la demo pedida: home → Crear tu proyecto → Mis ciclos → la ficha → Explorar con «Cambiar» → Preguntar → El
    brief. Después, los criterios 2, 3 y 4, el cierre y el plan B sin red.
  - Antes de escribirlo verifiqué lo que afirma:
    - la función `/api/preguntar` respondió `{"ok":true,"clave":true}`;
    - el modelo es `openai/gpt-oss-120b` (con `gpt-oss-20b` de reserva);
    - cada mensaje de Preguntar dice quién contestó;
    - la tabla de fuentes del home dice cada cuánto se actualizaría.
- **`app/presentacion/` (el making of), al día:**
  - Capturas nuevas de la app de hoy con `codigo/capturar_making_of.js`: home, Crear tu proyecto, Mis ciclos, las
    tarjetas, Diseñar (corte y material) y El brief.
  - Las del 16/11 (la entrada de tres preguntas y Tendencias) quedan con fecha, como «antes».
  - Hay una lámina nueva, «La devolución del 24/11», con citas textuales de `devolucion.md`.
  - Ya no aparecen la clave pegada, «Más → El brief» ni las tres preguntas como presente.
  - El logo de la barra va en Bodoni, la única Bodoni, como en la app.
- **`entregas/entrega_final/preguntas_probables.md`**: diez preguntas con su respuesta en dos líneas. Al verificarlas
  contra el código corregí tres cosas que iba a escribir de memoria:
  - la silhouette vigente es 0,30 y no 0,32;
  - en el pico, fast fashion entra y el lujo espera;
  - el año de la ventana es por categoría, no por el plazo de producción: el diseñador emergente produce en 3 meses y
    decide para 2030.
- **El recorrido** (`entregas/entrega_4/recorrido/`, 33 capturas) se regeneró con la Mis ciclos nueva.

## 2026-11-29 · Vuelta V, punto 1: Mis ciclos con lo mínimo necesario y vuelve «Uno contra otro»

Pedido: «lo mínimo necesario. En la pantalla sólo queda el título, el dato, una conclusión de una línea por gráfico y de
dónde sale el dato… SACAR todo lo de la vuelta U… GANA TERRENO arriba y PIERDE TERRENO abajo, MÁS GRANDES… VUELVE "UNO
CONTRA OTRO"».

- **Salen** «Cuándo picó cada uno», «Cómo se lee» y la línea de por qué no coinciden las cuentas. Esa explicación pasa a
  `entregas/entrega_final/preguntas_probables.md`.
- **Gana / Pierde más grandes.** Su alto base es 210 px. Queda en 188 px (fast fashion) y 200 (diseñador emergente) en
  1440×900, 233–245 en 1920×1080 y 150 en 1280×800.
  - Para hacer lugar en 1440: «Editar» va en la misma línea que el proyecto, el título y los selectores de «Uno contra
    otro» comparten renglón, y bajan los márgenes.
  - Queda lo que ya funcionaba: el hover aísla una línea, el click abre la ficha y la línea de una tarjeta que no está
    entre las cinco se suma al pasar.
- **Una conclusión de una línea**, calculada: «Jeans baggy duplicó su peso en dos años» (el cociente 2024/2022 entre 1,9
  y 2,85) / «Blusa bajó 31 puntos en dos años». Otros casos: «triplicó» y «perdió la mitad de su peso».
- **«Uno contra otro», compacto** (`mcDuelo*`, a partir de `tvDuelo` del 10/11).
  - Dos líneas de 2010 a 2024, en la misma escala 0–100 que Gana / Pierde. Por defecto, Jeans skinny contra Jeans baggy.
  - Los nombres son selectores en color de link, subrayados, con ⌄ y fondo al pasar el mouse. Abren la lista de los 65
    atributos con buscador.
  - La conclusión se calcula con el último cruce: «Jeans baggy pasó a Jeans skinny en 2021». Si no se cruzan: «No se
    cruzan: X siempre pesó más».
  - Click en una línea → la ficha de ese atributo.
  - Si no entra, se achica primero «Uno contra otro» (hasta 150 px) y después Gana / Pierde (hasta 150, con cuatro
    líneas). Si aun así no entra, sigue la regla de la vuelta U: la columna baja con la página y se pega por abajo, sin
    scroll interno. No hizo falta en ninguna de las seis combinaciones medidas.
- **Una sola línea de fuente** al final de la columna: «Google Trends · todo el mundo · 2010–2024. 100 = el año en que
  más pesó la búsqueda de ese atributo; 1 punto = 1 % de ese máximo (no es una cantidad de búsquedas).»
  - Cambié «más se buscó» por «más pesó la búsqueda»: GREL no es volumen, es el peso frente a las otras búsquedas de
    moda. Así no contradice el detalle.
  - El (i) despliega tres renglones: es el peso frente a la mediana de 16 búsquedas de moda; 2025 queda afuera por el
    salto de medición; no compara un atributo con otro.
- **Celular:** el carrusel queda «Gana · Pierde · Uno contra otro», con la línea de fuente debajo.

Capturas en `diseno/rediseno_2026-11-24/V/`. Hay antes y después, en fast fashion y diseñador emergente, en 1280×800,
1440×900, 1920×1080 y 393, más la lista abierta (`*_hover`) y el (i) abierto. `probar_demo.js` da 8 de 8 en la compu y
en el celular.

## 2026-11-29 · Vuelta V, punto 2: home, «Y estas fuentes lo comprueban» en fichas

Pedido: «El párrafo "Comprueban, no deciden: Reddit (…)" es un bloque de texto que no se lee. Que quede con la misma forma
que "Dos fuentes deciden", pero más chico».

- El párrafo pasa a un subtítulo, «Y estas fuentes lo comprueban», y una grilla de seis fichas: nombre en negrita, para
  qué sirve en pocas palabras y los años.
  - Reddit · de qué se habla, mujeres y hombres · 2012–2025
  - Google Shopping · intención de compra · 2008–2025
  - Lyst · las marcas más buscadas · 2018–2026
  - H&M · compras reales · 2018–2020
  - Amazon · reseñas de compradores · 2012–2023
  - Google Argentina · 14 términos en español · 2004–2025
- Los años de Google Argentina salen de `datasets/fuentes_y_descargas.md`.
- La grilla tiene tres columnas en la compu y dos en el celular.
- La frase de cada cuánto se actualizaría queda en una línea aparte, de 13 px.
- Salieron del home los detalles de cada fuente: «foros de moda en inglés», «sin país», «el dataset no dice el país» y
  «reseñas de amazon.com». Siguen en Acerca de y en el racional.

Capturas: `diseno/rediseno_2026-11-24/V/antes_home_datos_*` y `despues_home_datos_*` / `despues_fichas_home_datos_393`.

## 2026-11-29 · Vuelta V, punto 3: texto de más en Diseñar, Explorar, la ficha, Preguntar y El brief

Pedido: «Sacá los párrafos que no son título, dato, conclusión ni fuente. NO reescribas nada nuevo: sólo sacás o acortás…
pasame la lista de lo que sacaste, pantalla por pantalla». Acerca de no se tocó.

Hice el inventario en el navegador: cada párrafo visible de 25 caracteres o más, pantalla por pantalla.

- **Explorar ciclos:** sale el bloque «Cómo se lee · CICLO no predice» (la etapa, lo punteado, el 100), porque repite el de
  la ficha. La línea bajo el gráfico ya dice «Índice 0–100 de su propio máximo · punteado: no predice», con su (i).
- **Preguntar:** sale «Por un atributo, una marca o un diseño tuyo. (CICLO te contesta con los datos que tiene.)».
- **Diseñar (paso Corte):** «Se mide en jeans porque es donde Google Trends separa los cortes; vale como referencia para
  cualquier pantalón largo.» se acorta a «Se mide en jeans porque es donde Google Trends separa los cortes.»
- **El brief:**
  - sale el subtítulo «Te llega un encargo. Diseñás en tres toques. CICLO te dice si tuviste ojo.». El de «¿Lo viste
    venir?» queda, porque es la pregunta del juego;
  - «Clavás con 7 o más. Encadená briefs y armá una racha.» se acorta a «Clavás con 7 o más.»;
  - en el veredicto sale la frase «Mi look: 6/10 para Miu Miu, 7/10 para COS, 6/10 para Zara.», que repetía los tres
    puntajes de arriba. «Copiar» sigue copiando esa frase.
- **La ficha:** no saqué nada.
  - «Cómo se lee · CICLO no predice» queda, porque es lo que pidió la devolución F («que quede claro que no predice: qué
    es la etapa, qué es lo punteado, qué es 100»).
  - La nota «Índice 0–100… Google y Vogue no separan por género» queda: es la fuente y lo que pidió la devolución D.
  - El porqué de la señal es la conclusión.
- **Quedaron a propósito:**
  - los ejemplos de conversación de Preguntar (devolución G) y «Contestó: …», que es la fuente de cada respuesta;
  - «Todos los públicos y mercados, sin filtro.» en Explorar (devolución E);
  - las definiciones de cada opción de Diseñar (son el dato de la opción);
  - «A las tres seguidas, una pieza de archivo.» en «¿Lo viste venir?».

Capturas: `diseno/rediseno_2026-11-24/V/despues_{explorar,preguntar,brief,brief_veredicto}_1440.png`.

## 2026-11-29 · Vuelta V, cierre: preguntas, guion y una advertencia sobre «Uno contra otro»

- **`preguntas_probables.md`.** «¿Qué es un punto?» y «¿Por qué ganan 29 y entran 24?» ya estaban (1 y 2). Ahora dicen
  dónde se ve cada cosa: la línea de fuente y su (i); la 2 ya no está en pantalla y se contesta de palabra.
  - La 6 («¿Por qué tantos picos en 2010?») pasa a «¿Qué quiere decir que se crucen?», porque la línea de tiempo salió.
  - La 10 («tu ventana») apunta a la ficha.
- **`guion_demo.md`:** el paso de Mis ciclos y la fila de la tabla ya no nombran «Cómo se lee», la línea de tiempo ni la
  línea chica.
- **Las demás piezas:**
  - el making of: el texto de la lámina de la devolución y la captura de Mis ciclos;
  - el recorrido de 33 capturas, regenerado;
  - la fila de Mis ciclos del racional y su PDF.
- **Advertencia, para decidir:** cada curva de «Uno contra otro» está sobre su propio 100. «Jeans baggy pasó a Jeans
  skinny en 2021» quiere decir que baggy quedó más cerca de su propio máximo que skinny del suyo, no que se busque más.
  - El (i) de la fuente lo dice («no compara un atributo con otro»), pero el gráfico invita a comparar.
  - Pasaba igual con `tvDuelo` el 10/11.
  - La respuesta 6 de `preguntas_probables.md` y el guion lo dicen de palabra.
  - Si se quisiera comparar volúmenes, habría que bajar los dos términos juntos en un mismo pedido a Google Trends. No
    está hecho.

**Arreglo de último momento (vuelta V).** A 1400 px de ancho los nombres de «Uno contra otro» se cortaban («Jeans
ski…»).
- Ahora no se cortan nunca: si no entran al lado del título, bajan de renglón.
- En 1440 entran en un renglón: cambian el espacio entre título y selectores (de 10 a 8 px) y el espaciado de letras del
  título.
- Se midió en 1280, 1366, 1400, 1440, 1536 y 1920 de ancho: nada cortado.
- El recorrido, el making of y las capturas de la vuelta V se regeneraron después del arreglo.

**30/11 · Groq.**
- La noche del 29/11, contra la versión publicada, la demo dio 6 y 7 de 8: fallaba la pregunta de Preguntar. Groq
  respondía 429 incluso a una pregunta suelta, después de unas 20 corridas seguidas de `probar_demo.js` (cada una usa
  unos 12.000 tokens). No era un cambio de la vuelta V.
- El 30/11, la misma pregunta respondió en 3 segundos (6.453 tokens) y la demo dio 8 de 8 contra
  https://ciclo-udesa.netlify.app/.
- El guion ahora dice que la demo se corre una sola vez antes de la presentación.

## 2026-11-30 · Netlify se publica sin las fotos de Vogue

Pedido: «que paso con teflify, no podes arrglarlo?». El aviso decía que no se publicara en Netlify con
`app/fotos_offline/` adentro, porque `netlify deploy --dir app` sube la carpeta desde el disco sin mirar `.gitignore`.

- **Nuevo script `codigo/publicar_netlify.sh`.**
  - Copia `app/` a una carpeta temporal, sin `fotos_offline/`, y se niega a publicar si la carpeta se coló en la copia.
  - Publica esa copia como borrador y la pasa a producción con `restoreSiteDeploy`, como desde el 03/11.
- **Probado con 264 fotos ya bajadas en el disco.** Netlify quedó publicado y `/fotos_offline/indice.json` y una foto
  dan 404 en https://ciclo-udesa.netlify.app/.
- GitHub Pages no tenía el problema: publica lo que está en git.
- El readme, el script de fotos, el guion y CLAUDE.md ahora dicen que se publica con este script.

## 2026-11-30 · Las fotos sin red, bajadas y probadas

Pedido: «corré bajar_fotos_offline.js vos».

- Bajaron las 1.138 fotos, sin fallas: 72 MB en `app/fotos_offline/`. Estimé 44 MB porque medí una sola foto (57 KB),
  y el promedio real es de unos 64 KB.
- **Prueba sin red** (Vogue bloqueado, `?offline=1`): en home, Mis ciclos, Diseñar, Explorar, Preguntar y El brief,
  todas las fotos visibles salen de la carpeta y ninguna queda rota.
  - En el home, la primera foto se pide igual a Vogue antes de que el script la cambie. Sin red ese pedido falla y la
    imagen se reemplaza sola.
- **La pared de Acerca de ya no se muestra:** `acercaPared()` no se llama desde el rediseño de Acerca de. Las 430
  miniaturas de la pared que bajó el script sobran (unos 3 MB). No se tocó.
- `git status` no muestra la carpeta: está en `.gitignore`.
- Netlify se publicó con `codigo/publicar_netlify.sh`: allá las fotos dan 404.

## 2026-11-30 · Vuelta W, punto 1: Mis ciclos sin columna, un solo formato de gráfico

Devolución de Iván (30/11, por mail; copiada en `entregas/entrega_4/devolucion.md`): «algunos elementos tienen dos
gráficos separados, mientras que otros combinan múltiples líneas en un solo gráfico. Sería conveniente unificar este
criterio» y «no considero ideal que todos los gráficos se encuentren agrupados». En Mis ciclos chocaban las dos cosas:
la columna lateral juntaba tres gráficos de formatos distintos (Gana y Pierde de 2016 a 2024 con los nombres al final
de cada línea; «Uno contra otro» de 2010 a 2024 con los nombres como selectores arriba), lejos de las tarjetas que
explicaban.

- **Se va la columna lateral** (`.mclado`, su alto calculado y su sticky; `mcDueloPintar`, `mcGrafica`, `mcPanel`,
  `moviPanel` en Mis ciclos, el carrusel del celular `.mcpest`). Mis tendencias ocupa todo el ancho: cuatro tarjetas
  por fila en la compu.
- **La barra del proyecto** («PROYECTO Verano 27 · Mujer · Para una marca · Fast fashion · Editar», `.mcproy`) queda
  pegada debajo del menú mientras se baja. Es lo único sticky de la pantalla. Sin proyecto, el aviso no se pega.
- **Cada gráfico, arriba de su grupo** (`mcTend()` deja un lugar `.mcwslot` debajo de cada título de grupo):
  - Entrar → «Gana terreno»: las 5 que más suben de las 65.
  - Esperar → «Uno contra otro»: por defecto, la primera tarjeta de Esperar contra la primera de Entrar de su misma
    categoría (si no hay, la primera de Entrar). Para fast fashion, mujer: Tweed contra Gamuza. Los dos nombres son
    selectores con buscador sobre los 65; lo que se elige se mantiene al ir a una ficha y volver.
  - Salir → «Pierde terreno»: las 5 que más bajan.
- **El criterio (lo que pide Iván): un solo formato para los tres** (`mcWBloque`, `mcWSVG`):
  - un solo gráfico de líneas por grupo, nunca dos gráficos para la misma pregunta;
  - eje 2010–2024, 0–100 de GREL, con la franja 2022→2024 marcada;
  - el mismo alto (260 px en la compu, 220 en el celular) y el mismo ancho (8 de 12 columnas), con la leyenda en las 4
    restantes (en el celular, abajo, en dos columnas);
  - los mismos colores en el mismo orden (`--s1`, `--s2`, `--s4`, `--s3`, `--s5`) y la misma letra;
  - arriba, el título en etiqueta mayúscula y una línea de conclusión calculada (`mcConclusion`, `mcDueloConc`). Nada
    más.
- **Lo que ya funcionaba, igual:** pasar por una línea o por un nombre la resalta y apaga las otras; un click abre la
  ficha; pasar por una tarjeta resalta su línea si está en el gráfico de su grupo (`mcWDeTarjeta`; en el celular el
  primer toque resalta sólo en ese caso). Las líneas que no están entre las cinco ya no se agregan al gráfico.
- **Una sola línea de fuente**, debajo de «Gana terreno», con su (i) de tres renglones. Se verificó contra
  `codigo/pegar_lotes_trends.py`: cada año, la búsqueda del atributo sobre la mediana de 16 búsquedas de moda de
  referencia, y 100 en su mejor año entre 2010 y 2024; `terreno()` es 2024 menos 2022 en esos puntos. El texto pedido
  es exacto y quedó tal cual.
  - **Corregido:** la tarjeta de fuente `t` (la que aparece al pasar por «+50») decía «frente a 35 búsquedas de moda» y
    «2016–2024». Las 35 son las del K-means, no las de GREL. Ahora dice 16 búsquedas de referencia y 2010–2024.
- **Probado:** demo 8 de 8; hover de tarjeta, de línea y de nombre; click en línea y en nombre abren la ficha; el
  buscador de «Uno contra otro»; el (i); fast/premium/nicho, mujer/hombre/todos, «por mi cuenta» (el grupo se llama
  Explorar y lleva igual «Uno contra otro») y sin proyecto; 393, 800, 1280, 1440 y 1920 de ancho, sin errores.
- Capturas de antes y después en `diseno/rediseno_2026-11-24/W/` (1440×900, 1920×1080 y 393×852: arriba, Esperar,
  Salir, la página entera, hover, el (i) y el buscador).

## 2026-11-30 · Vuelta W, punto 2: los gráficos del resto de la app, en espera

Felipe le preguntó a Iván a qué pantalla se refiere. Hasta que conteste, no se toca nada fuera de Mis ciclos. Se
recorrieron todas las pantallas (con todo lo plegable abierto) y el código de cada gráfico. Esta es la lista, para
decidir.

**(a) Gráficos separados que podrían ir en uno solo**

1. **La ficha (desde Mis ciclos y en Explorar, «El recorrido de…»).** Es el caso que describe Iván palabra por palabra.
   - Un atributo con 3 o 4 capas (31 de 65) va en un solo gráfico de varias líneas (`recChart`).
   - Uno con 1 o 2 capas (34 de 65: 15 con una, 19 con dos) va en franjas separadas, una por fuente (`capaFranjas`,
     desde el 17/11). Por ejemplo, Falda maxi o Blusa: dos gráficos, uno por fuente.
   - El mismo lugar de la misma pantalla cambia de criterio según el atributo.
2. **Preguntar, «La curva que importa»** (la respuesta a una foto). El atributo principal va solo en un gráfico y
   «Ver las otras» abre un segundo gráfico con el resto (`ltCurva` llama dos veces a `rvCurvas`). Son la misma serie y
   el mismo eje (búsqueda 2010–2024): podrían ir en un gráfico con la principal resaltada.

**(b) Gráficos lejos de la sección que explican**

1. **Explorar ciclos.** «El recorrido de <atributo>» es su único gráfico y está al final de la página, después de cinco
   filas de tarjetas: a 1440 px empieza en el píxel 11.200 de 11.900. Cada tarjeta dice «Ver su recorrido ↓» y baja
   hasta ahí. Es el patrón «agrupados al final».
2. **El PDF de pantallas del 17/11** (`entregas/entrega_4/ciclo_pantallas_paso_a_paso.pdf`, 37 páginas, no está en git).
   Si Iván miró ese PDF, la «última página» puede ser Explorar de entonces («El ciclo»), que terminaba con los tres
   gráficos de jeans por corte (amplios, medios, ajustados), uno por corte. Esos tres gráficos ya no están en la app:
   salieron el 24/11 con sus funciones (`jeansShare`, `jeansSub`, `pintarJeans`; commit `568f747`). Hoy no hay nada
   que unificar ahí.

**Revisados, sin choque**

- Home, Diseñar, El brief (el encargo), Mi cuenta: no tienen gráficos de lectura. Diseñar sólo muestra una minilínea
  de 100×22 dentro de cada opción, como parte del botón.
- Acerca de, «Cómo se arma una señal»: un gráfico por paso, cada uno en su paso (paso 1: pasarela y los tres jeans en
  un solo gráfico de cuatro líneas; paso 3: los cuatro números, en un solo gráfico). El paso 2 muestra los tres jeans en
  tres fichas de números, no en gráficos.
- El brief, «¿Lo viste venir?»: un solo gráfico, junto a su pregunta.
- Preguntar, respuesta a una pregunta: la pieza de datos va dentro de la respuesta, un gráfico.
- Fuera del menú (sólo con link directo): El modelo, Marcas, Retornos y Adiviná. Cada gráfico está junto a su sección.

**Además, si se quiere llevar el formato de Mis ciclos al resto** (no lo pidió Iván con estas palabras): los gráficos de
línea tienen formatos distintos. La ficha y Explorar arrancan en el primer año con dos capas y llegan a 2030 con el cono; Preguntar va de 2010 a 2024 en la
escala de lo que muestra, no en 0–100; Acerca de va de 2010 a 2025; Mis ciclos, de 2010 a 2024 en 0–100.

## 2026-11-30 · Vuelta X: Mis ciclos vuelve a la propuesta original de Cristian

Pedido: «Mis ciclos, versión final y simple (lo que pidió Cristian al principio)». Se vuelve a lo que Cristian marcó
en la devolución del 24/11: Gana terreno arriba y Pierde terreno abajo, un gráfico debajo del otro, compactos, antes de
las tarjetas.

- **De arriba hacia abajo, a todo el ancho:** «Mis ciclos» y la línea del proyecto (la barra sticky debajo del menú
  queda); «Gana terreno»; justo abajo, «Pierde terreno»; una sola línea de fuente con su (i) (el mismo texto,
  verificado en la vuelta W); «Mis tendencias» con Entrar / Esperar / Salir y sus tarjetas, como estaban.
- **Salen de Mis ciclos:** los gráficos arriba de cada grupo (los grupos vuelven a ser título + tarjetas) y «Uno contra
  otro». Su código queda (`mcWBloque('v')`, `mcDueloConc`, `mcDueloEventos`), pero no se muestra acá.
- **El formato de la vuelta W se mantiene** en los dos gráficos: el mismo renderer (`mcWBloque`, `mcWSVG`), eje
  2010–2024, 8 columnas con la leyenda en las otras 4, título en etiqueta y una conclusión. Poco aire entre los dos
  (10 px).
- **Que «Mis tendencias» asome en la primera pantalla** (`mcWAjustar`): en la compu, si el título no entra arriba del
  borde inferior, los dos gráficos se achican juntos (de 260 px, mínimo 150). Nunca se saca nada. Medido: en 1440×900
  los gráficos quedan en 224 px y «Mis tendencias» empieza en el píxel 852; en 1920×1080, a 260 px y en el 924; en
  1280×800, a 174 px y en el 752.
- **Celular:** lo mismo apilado (Gana, Pierde, fuente, Mis tendencias), cada gráfico de 220 px con la leyenda abajo,
  sin carrusel ni pestañas.
- **Lo que funcionaba, igual:** pasar por una línea o un nombre la resalta y un click abre la ficha. Pasar por una
  tarjeta resalta su línea si está en cualquiera de los dos gráficos (`mcWDeTarjeta`).
- **Probado:** demo 8 de 8 (el paso 2 ahora espera `#mcgrafs .mcw svg`), hover de tarjeta, de línea y de nombre, click
  en línea y en nombre, el (i), sin errores. Capturas en `diseno/rediseno_2026-11-24/X/` (los «antes» son los
  «después» de la vuelta W).
- **La lista del punto 2 de la vuelta W sigue en espera** de la respuesta de Iván.

## 2026-11-30 · Vuelta Y: los gráficos de Mis ciclos salen del proyecto, y el texto se entiende

Pedido: «que los gráficos sean DEL PROYECTO y que el texto se entienda». La estructura de la vuelta X queda.

**Punto 1 · Los gráficos salen del proyecto, y para eso cambió la señal.**
- «▲ Para entrar»: de las tarjetas Entrar de este proyecto, las 5 que más crecieron 2022→2024. «▼ Para salir»: de las
  Salir, las 5 que más cayeron. Con menos de 5 se muestran las que haya; con 0, una línea («En este proyecto no hay nada
  para salir»). Títulos y líneas en el color de su señal (cinco tonos del verde o del rojo). Debajo del título, «Las 5
  que más crecen de tus 15 para entrar», con las cuentas reales.
- **La verificación dio idénticos.** Con Mujer · Para una marca · Fast fashion y con High fashion salían las mismas 5 y
  5. Sólo 13 de 65 atributos están en el K-means, y sólo en esos el tipo de marca cambiaba la señal; los otros 52
  decidían por si subían o bajaban más de 3 puntos, igual para cualquier marca. Entre fast y high cambiaban 4 (Buzo,
  Floral, Cargo, Trench), ninguno entre los que más se mueven. Se le preguntó a Felipe y eligió cambiar el modelo de
  señal (las otras opciones: dejarlo igual y decirlo, o priorizar en el gráfico los atributos que dependen del proyecto).
- **El cambio (`etapaBusqueda`).** Los 52 sin pasarela reciben una etapa calculada sólo con su búsqueda (GREL) y decide
  la misma regla `CONSEJO` que en el K-means. La etapa:
  - casi quieta (±3 de 2022 a 2024): sin etapa, Esperar, como antes;
  - cae: Saturada;
  - sube y en 2023–24 está en 85 o más de su mejor año: Pico;
  - sube y ya tuvo un año de 85 o más en 2010–2017 que bajó a 50 o menos en 2015–2022: En retorno;
  - sube y está debajo de 40: Emergente; si no, En ascenso.
  Quedan 21 saturadas, 7 en ascenso, 9 en retorno, 3 en pico y 12 quietas. Los umbrales (85, 50, 40) son una regla
  declarada, no se ajustaron contra nada; la etapa por búsqueda es más pobre que la del K-means (no ve la pasarela) y
  la ficha dice de dónde sale («En ascenso, por la búsqueda»).
- **Qué cambia en los cuatro tipos de marca (mujer, para una marca):**
  - Fast fashion: Entrar 15 (antes 24), Esperar 21, Salir 29. Para entrar: Jeans baggy, Gamuza, Merino, Mocasines,
    Plisado.
  - High fashion: Entrar 8 (antes 20), Esperar 28, Salir 29. Para entrar: Jeans baggy, Gamuza, Merino, Plisado, Rayas.
  - Contemporary: igual que fast fashion en los gráficos (15 / 21 / 29).
  - Diseñador emergente: Entrar 17, Esperar 12, Salir 36. Para entrar: Jeans baggy, Gamuza, Falda maxi, Lana, Popelina.
  - **«Para salir» es igual en fast, contemporary y high fashion** (Blusa, Cut-outs, Vestido cruzado, Polera, Vestido
    slip): en `CONSEJO`, lo saturado es Salir para todos. Cambia en la marca de autor (36, suma lo que está en pico).
  - Las tarjetas cambian más que los gráficos: en fast fashion, Falda maxi, Lana y Popelina pasan a Esperar (en retorno:
    «está volviendo, pero todavía no») y Mocasines entra (en pico: «el último tren»); en high fashion, Mocasines espera.
- Los datos del asistente (`app/llm/ciclo_datos.md`, `codigo/armar_datos_llm.js`) también dicen la etapa por búsqueda.

**Punto 2 · El bloque «Tu proyecto».** Fondo gris de la paleta y esquinas redondeadas, con los dos gráficos adentro.
Arriba: «Tu proyecto» en etiqueta, el nombre en H2, las opciones como chips y «Editar». Debajo, una línea: «Google no
separa por público ni por tipo de marca: lo que cambia con tu proyecto es cuáles te convienen.» (ahora es cierta en
los gráficos también). Mis tendencias queda afuera. La barra fina sticky aparece recién cuando el encabezado del bloque
sale de la pantalla, para no repetir el proyecto dos veces. Sin proyecto o con el perfil de un link, el aviso de siempre
queda arriba y el bloque sólo tiene la línea honesta.

**Punto 3 · El texto, para cualquiera.**
- Sale «Cada línea se compara con su mejor año…» y el «+50». Arriba de los gráficos: «Cuánto se buscó cada tendencia en
  Google, año por año (todo el mundo, 2010–2024).» con un (i).
- **El (i), verificado contra GREL** (`codigo/pegar_lotes_trends.py`). El texto pedido decía «entre todas las búsquedas
  de moda»: GREL divide por la mediana de 16 búsquedas de moda de referencia. Se corrigió el texto, no el cálculo:
  «No son cantidades de búsquedas: Google no las da. Es cuánto pesa esa palabra frente a otras 16 búsquedas de moda que
  tomamos de referencia, cada año, y se lleva a 100 en su mejor año. Por eso cada tendencia se compara sólo con su
  propia historia, no con otra. 2025 queda afuera porque ese año Google cambió cómo mide.»
- En el eje, al lado del 100: «su año más buscado».
- Los nombres de las líneas dicen «50 → 100» (2022 → 2024). Al pasar el mouse, o con el primer toque en el celular,
  aparece una frase armada con los números de cada atributo (`mcFrase`): «En 2022 se buscaba la mitad que en su año más
  buscado; en 2024 llegó a su máximo.» Usa la mitad, un tercio, un cuarto, dos tercios o tres cuartos cuando el número
  está a 2,5 o menos; si no, el porcentaje.
- Las tarjetas, la ficha y Explorar dicen «Búsqueda 2022 → 2024: 50 → 100». La barrita de la tarjeta salió: medía los
  puntos ganados, que ya no se muestran.
- **Probado:** demo 8 de 8 después de cada punto; 1440×900 con «Mis tendencias» en el píxel 850 (gráficos de 166 px);
  393 apilado con la leyenda en una columna; sin errores. Capturas en `diseno/rediseno_2026-11-24/Y/`.

## 2026-11-30 · Vuelta Z: Mis ciclos en % de su récord y con datos del proyecto; Explorar desde 2010

**1 · Lo que sale.** La línea «Google no separa por público ni por tipo de marca: lo que cambia con tu proyecto es
cuáles te convienen». No quedaba otra frase de «te conviene» en Mis ciclos (los títulos de grupo sólo dicen la señal y
la cuenta). El bloque «Tu proyecto» queda.

**2 · Colores.** Cada línea vuelve a la paleta categórica (`--s1`, `--s2`, `--s4`, `--s3`, `--s5`), con el nombre del
mismo color. Sólo «▲ Para entrar» y «▼ Para salir» llevan el color de la señal.

**3 · En porcentaje de su año récord.**
- Arriba: «Cuánto se buscó cada tendencia en Google, en todo el mundo, de 2010 a 2024. 100 % = su año récord.» El eje
  dice 0 %, 50 %, 100 %.
- Cada nombre: «Jeans baggy 50 % → 100 %» (2022 → 2024). Al pasar o tocar (`mcFrase`, con `mcRecord`): «2022: 58 % de su
  año récord (2016). 2024: 86 %.»; si un año es el récord, «2024: 100 %, su año récord».
- Tarjetas, ficha y Explorar: «Búsqueda 2022 → 2024: 58 % → 86 %».
- El (i), en lenguaje simple. El texto pedido decía «entre todas las búsquedas de moda»; GREL divide por la mediana de
  16 búsquedas de moda de referencia (`codigo/pegar_lotes_trends.py`), así que dice «frente a otras 16 búsquedas de
  moda, año por año». Es la misma corrección de la vuelta Y: se cambia el texto, no el cálculo.

**4 · Datos que cambian con el proyecto. Inventario** (qué hay por atributo que dependa del público o del sector):

| Dato | Depende de | ¿Por atributo en la app? | ¿Se muestra? |
|---|---|---|---|
| Reddit r/femalefashionadvice (`RDS`) | Público: mujeres | Sí, 2012–2025, por término | Sí, en la leyenda: «Reddit mujeres +43» (puntos 2022→2024 de su índice); si no aparece, nada |
| Reddit r/malefashionadvice (`RDH`) | Público: hombres | Sí, 2012–2025, por término | Sí: «Reddit hombres +57». Sin género: los dos |
| Catálogo de Zara, 19/02/2024 (228 prendas reales) | Sector: fast fashion | Sólo 5 de los 65: amplio (38 prendas), recto (16), ajustado (5), cuero (28), gamuza (20). Amplio, recto y ajustado son siluetas de todo el catálogo, no sólo jeans | Sí, sólo en fast fashion: «Zara: 20 prendas de gamuza» (la fecha, en la frase y en la fuente). «Punto» (37) no tiene atributo igual entre los 65 («Punto trenzado» es otra cosa): no se usa |
| Zara 2018–2022 | Sector: fast fashion | Es un catálogo sintético | No: nada simulado |
| H&M, compras 2018–2020 (30,6 M) | Sector: fast fashion | No: en la app sólo está el total | No |
| Lyst Index, Q1-18 a Q2-26 | Sector: contemporary / high fashion | No: es por marca | Sí, como marcas del sector: debajo de los chips, «High fashion: como Loewe (n.º 17 en Lyst, Q2-26), Miu Miu (n.º 2), Bottega Veneta (n.º 14)» y «Contemporary: como COS, Massimo Dutti (n.º 10 en Lyst, Q2-26), Arket». COS y Arket no están en el top 20 de Q2-26: van sin puesto. Miu Miu está n.º 2, no n.º 1 |
| Las marcas de referencia de `PERFIL` | Sector | — | Fast fashion: «como Zara, H&M, Shein» (ninguna está en Lyst). Diseñador emergente no tiene marcas de referencia: no hay línea |
| Amazon, Google Shopping, informes de Lyst | Nada del proyecto | — | No cambian con el proyecto |

Para que «Mis tendencias» siga asomando en 1440×900 con la segunda línea de la leyenda, la leyenda es más compacta y
la vista tiene menos aire arriba (en la compu): queda en 852–886 px según el proyecto.

**5 · Explorar.**
- «ver desde 2004» aparece sólo si el atributo tiene algún dato real antes de 2010 (`recPre2010`). Hoy no lo tiene
  ninguno: la búsqueda corregida empieza en 2010, la pasarela de Vogue en 2010 y Reddit en 2012. El botón no aparece
  y el gráfico arranca en 2010 (antes arrancaba en el primer año con dos capas, que podía ser 2012).
- **Atributos sin gráfico.** Se revisaron los 65 del selector (el `<select>` oculto y el panel «Cambiar») en 393, 800
  y 1440, en local, en Netlify y en GitHub Pages: los 65 dibujan (31 con el gráfico de capas, 34 en franjas). Campera
  dibuja dos franjas (búsqueda y Reddit hombres). Lo que sí pasaba: al buscar «Campera» en el buscador de arriba
  aparece su tarjeta, pero el recorrido de abajo seguía mostrando el atributo anterior hasta tocar la tarjeta. Ahora, si
  la búsqueda deja una sola tarjeta, el recorrido pasa a ese atributo. Además, `recDibujable` saca del selector, del
  panel, de «Probá también» y de las tarjetas cualquier atributo que no tenga al menos una serie con dos años para
  dibujar (hoy no saca ninguno).

**6 · Fuentes.** `entregas/entrega_final/preguntas_probables.md` termina con una tabla de las 17 fuentes y piezas
calculadas: qué mide, país, período, quién lo produce, cómo se cruza, límite y dónde se ve (verificado contra el código).

Probado: demo 8 de 8 después de cada punto; mujer · fast, hombre · high, sin género · contemporary y mujer · emergente;
393; sin errores. Capturas en `diseno/rediseno_2026-11-24/Z/`.

## 2026-11-30 · Vuelta AA: menos texto y un solo cartel por vez

Pedido: en Mis ciclos, al pasar por «Gamuza» se abrían tres cajas sobre lo mismo (el texto chico de la leyenda, un cartel
blanco con la frase y el cuadro negro de la fuente de Reddit). Regla para toda la app: nunca más de un cartel abierto, y
ningún texto que aparezca sólo por pasar el mouse con más de dos renglones.

**1 · Los gráficos.** Pasar por una línea o un nombre sólo resalta esa línea y apaga las otras: sale la frase (`.mcwexp`) y
el `title` nativo del nombre. Click → la ficha. Debajo de cada nombre, un renglón chico con los datos del proyecto en el
mismo formato que Google: «Reddit mujeres 33 % → 76 % · Zara: 38 amplias» (si no entra, se corta con «…»; no pasa en los
proyectos probados). Las líneas de «Para salir» se ven enteras cuando nada está resaltado (opacidad 1 fija; sólo se
apagan al resaltar una).
- **Reddit en % de su año récord en toda la app** (leyenda, tarjetas, ficha). Se verificó antes: `RDS` (50 términos) y
  `RDH` (41) están en 0–100 de su máximo y todos tienen un 100. Diferencia con Google: el récord de Reddit puede ser 2025
  (Reddit no tuvo el salto de medición), así que su 100 % es el récord de 2012–2025.

**2 · Los cuadros de fuente.** Se abren sólo con click o toque en una (i); nunca al pasar el mouse por un número o un
texto (se sacaron los `mouseover` de `data-src` y el toque-primero del celular). Se cierran con click afuera, Esc o al
bajar. Abrir uno cierra cualquier «?» o (i) desplegable, y al revés (`cerrarCarteles`).
- Cada fuente en tres renglones (`FUENTE_CORTO`): fuente · país · años / qué es / un límite. El ejemplo del pedido para
  Zara decía «España · 2018–2022»: ese es el catálogo sintético, que no se muestra; el que se usa es zara.com, febrero de
  2024, y así quedó.
- El detalle largo (`FUENTE_INFO`: de dónde viene, cómo lo procesamos, qué sacamos) no se borró: está en Acerca de →
  «De dónde es cada dato», en el racional (sección 3) y en `preguntas_probables.md`.
- Hay (i) al lado de cada dato de la ficha y de Explorar, y en cada fila de las tarjetas (en la compu aparecen al pasar
  por la tarjeta; en el celular, siempre). Los números con fuente que no tienen (i) (Acerca de, Preguntar, El brief) ya
  no abren nada: ahí la fuente está escrita en el texto.
- El gráfico de capas (ficha y Explorar), al pasar cerca de una curva, dice dos renglones: «Búsqueda · 2018 / 64 % de su
  año récord» (o «casos parecidos: … (no es un pronóstico)» en lo punteado). Antes abría la ficha entera de la fuente y,
  lejos de una curva, una lista de todas las capas.

**3 · Los grupos.** Cada título de grupo lleva arriba una línea de 2 px en el color de su señal y 60 px de aire antes. El
título no cambió de tamaño.

**4 · Las tarjetas.** Tres datos como máximo, uno por renglón: «Búsqueda: 50 % → 100 %», «Reddit mujeres: 33 % → 76 %»
(sólo si existe; sin género, los dos foros en el mismo renglón) y «Etapa: En ascenso» (sólo si existe). Salen el término
entre paréntesis y el «no aparece». La fuente, con la (i) de cada fila.

**5 · Probado como usuaria** (script que pasa el mouse por todo lo que reacciona y cuenta cajas a la vez):

| Pantalla | Qué había | Cómo quedó |
|---|---|---|
| Mis ciclos | Hasta tres cajas a la vez sobre un nombre: el renglón de la leyenda, la frase blanca y el cuadro negro de la fuente (8 renglones, 98 palabras), más el `title` nativo del nombre (5 renglones, 44 palabras). En las tarjetas, el cuadro negro al pasar por cada dato | Una sola cosa: el resaltado de la línea. Ninguna caja al pasar. La fuente, con la (i) |
| La ficha | Cuadro negro de 8 renglones al pasar por cada dato, más un `title` de 2 renglones. En el gráfico, la ficha de la fuente con el valor: hasta 10 renglones | Ninguna caja al pasar por los datos (una (i) al lado de cada uno). En el gráfico, 2 renglones |
| Explorar | Igual que la ficha: cuadro negro de 8 renglones (157 palabras) en el gráfico y en los números de las tarjetas | En el gráfico, 2 renglones; en las tarjetas, nada al pasar |
| Diseñar | Una caja como máximo (el `title` del logo) | Igual |
| Preguntar | Una caja como máximo: el `title` de los tokens, 2 renglones | Igual |
| El brief | Una caja como máximo | Igual |

En todas las pantallas, después: como máximo una caja a la vez, y nada de más de dos renglones al pasar el mouse.
Capturas en `diseno/rediseno_2026-11-24/AA/`.

## 2026-11-30 · Vuelta AB: que se entienda el porcentaje

Problema: «50 % → 100 %» se leía como «ahora → máximo», y con «58 % → 86 %» preguntaban por qué el máximo era 86.

**1 · Hoy y récord, por separado.** En la leyenda, las tarjetas, la ficha, Explorar y el porqué de la señal (`mcHoy`,
`mcHoyG`, `mcHoyR`, `mcHoyTxt`):
- «Hoy 86 % · récord en 2016»; si el último año es el récord, «Hoy 100 % · récord: hoy». En las tarjetas, corto:
  «Búsqueda: hoy 86 % · récord 2016».
- «Hoy» es el último año medido: 2024 en Google; **2025 en Reddit**, que no tuvo el salto de medición (así sale el
  ejemplo del pedido: «Reddit mujeres: hoy 100 % · récord: hoy» en Jeans baggy).
- «en 2022: 58 %», chico, en la ficha y en Explorar. En la leyenda no: no entraba en un renglón con Reddit y Zara.
- En la leyenda, Reddit va corto («Reddit mujeres: hoy 70 %»): con su récord y Zara el renglón se cortaba. El récord de
  Reddit está en las tarjetas y la ficha.
- En el gráfico, un punto vacío en el año récord de cada línea y uno lleno en 2024 (si 2024 es el récord, sólo el lleno).
- La conclusión de cada gráfico, en el mismo idioma (`mcWConc`): «Jeans baggy es la que más creció: estaba en 50 % en
  2022 y en 2024 llegó a su récord.» / «Blusa es la que más cayó: estaba en 98 % en 2022 y hoy está en 67 % (su récord
  fue en 2016).» La cuenta pasó al título: «▲ Para entrar · las 5 que más crecen de tus 15».

**2 · La línea de arriba**, en dos renglones: «Cuánto se buscó cada tendencia en Google, en todo el mundo, de 2010 a
2024. / 100 % = el año en que más se buscó. 50 % = la mitad que ese año.»

**3 · La (i).** Verificado antes de escribir: los gráficos dividen cada año por la mediana de **16** búsquedas de moda de
referencia (`codigo/pegar_lotes_trends.py`, «la mediana de GREL sigue siendo la de las 16 series originales»); las 35
son sólo las del K-means (`decisiones.md`, 20/10). El texto del pedido ya decía 16; quedó tal cual:

> Google no dice cuánta gente buscó algo: sólo dice cuánto se buscó comparado con otros momentos. Por eso usamos porcentajes de su mejor año.
> Lo medimos entre las búsquedas de moda (16 palabras de moda como referencia), para que no cuente que cada año se usa más Google.
> Cada tendencia se compara sólo con su propia historia, no con otra. 2025 no está porque ese año Google cambió la forma de medir.

**4 · De dónde viene cada dato.** Acerca de → «De dónde es cada dato» pasó de una tabla de 9 fuentes (de dónde, período,
cuánto, cada cuánto) a una de 16: cada fuente que se ve en la app, con qué mide, de dónde, años, quién lo produce, para
qué la usa CICLO y su límite, sin jerga. Se sumaron Reddit separado por foro, la etapa, la etapa por la búsqueda, lo
punteado, CLIP, el modelo que escribe y los informes de Lyst. Las (i) cortas dejaron de decir «pesa». En
`preguntas_probables.md`: qué es el 100 %, por qué 86 % y no 100 %, por qué no hay cantidades, por qué se divide por las
búsquedas de moda y por qué termina en 2024.

**5 · Releído.** Se reescribieron dos textos que había que leer dos veces: el porqué de la señal («hoy 86 % · récord
2016, búsqueda mundial 2022→2024, frente a las otras búsquedas de moda» → «hoy 86 % · récord 2016, en Google, todo el
mundo») y el de los atributos quietos («Sin etapa en el K-means: decide si gana o pierde terreno afuera» → «Casi no se
movió en Google entre 2022 y 2024»).

Probado: demo 8 de 8 después de cada punto; «Mis tendencias» asoma en 1440×900 (píxel 863); sin errores. Capturas en
`diseno/rediseno_2026-11-24/AB/`.

## 2026-11-30 · Vuelta AC: fotos sin créditos encima y Preguntar a prueba de demo

**1 · Créditos.** Ningún crédito escrito encima de una foto: salen `.pcred` (Diseñar, Mis tendencias, Explorar, El brief,
«¿Lo viste venir?», el gancho de El brief, la ficha), `.bfcred` (el encargo de El brief) y, en Preguntar, el pie de los
looks parecidos y de las fotos de la respuesta, con los degradés que estaban sólo para leerlos. `creditosAFoto()` pasa
cada crédito al `title` (aparece al dejar el mouse) y al `alt` de su imagen; Acerca de → «De dónde es cada dato» dice que
las fotos son de Vogue Runway y cómo ver la casa y la temporada. Diseñar no cambió en nada más.

**2 · Preguntar.**
- **Ejemplos nuevos** (salió «¿Cómo está Zara?», que no está en el Lyst Index): «¿Cómo está Prada?» (marca), «¿Cómo vienen
  los jeans baggy?» (atributo), «¿Qué está en su récord ahora?» (comparación entre las 65), «¿Qué conviene dejar para
  <tu sector>?» (proyecto), «¿Qué material le va a un jean baggy?» (la de la demo) y los tres looks de ejemplo (la foto).
- **Las reglas contestan por escrito** (`ltReglas`): marca de Lyst, atributo (hoy y récord, señal, Reddit), comparación
  de dos, récord, qué dejar o usar en tu proyecto, material para un corte (no hay cruce directo: lo dice y da los
  materiales con señal Entrar para tu sector, con «Armarlo en Diseñar →») y lo que CICLO no tiene («No tengo datos de Zara
  en el ranking de marcas. Sí tengo a Massimo Dutti y COS, del mismo grupo de precio: ¿te muestro alguna?», con los dos
  como botones). «qué material le hago a un baggy» se entiende como «material para jeans baggy» (`ltAtrs` reconoce
  «baggy», «jean baggy», «jeans baggy»). Lo que CICLO no tiene lo contestan sólo las reglas, sin gastar tokens.
- **Nunca se traba:** la llamada a Groq tiene 12 s como máximo; si no llega, si da 429 o 503, o si no hay red, la burbuja
  muestra la respuesta de reglas, sin mensaje técnico (antes, con 429 esperaba hasta 65 s dos veces con una cuenta
  regresiva: eso era «se trabó»). Mientras espera dice «Pensando…» y el botón de mandar y las sugerencias no responden.
  Con una foto, si Groq no contesta, la devolución de reglas.
- **Probado** con `codigo/probar_preguntar.js` (nuevo): toca cada ejemplo y la foto, con y sin Groq, y falla si alguno
  tarda más de 15 s o queda vacío.

| Ejemplo | Sin Groq (reglas) | Con Groq (Netlify, 30/11 17:05) |
|---|---|---|
| ¿Cómo está Prada? | ✓ 0,0 s: «Prada está #6 con la fórmula nueva…» | ✓ 1,3 s, 5.572 tokens: «Prada está #5 al cierre del tramo 1 (Q4-25) y #6 en el tramo 2 (Q2-26).» |
| ¿Cómo vienen los jeans baggy? | ✓ 0,0 s | ✓ 1,0 s, contestaron las reglas (Groq: 429, cupo del día agotado) |
| ¿Qué está en su récord ahora? | ✓ 0,0 s | ✓ 0,5 s, reglas (429) |
| ¿Qué conviene dejar para fast fashion? | ✓ 0,0 s | ✓ 0,5 s, reglas (429) |
| ¿Qué material le va a un jean baggy? | ✓ 0,0 s | ✓ 0,8 s, reglas (429) |
| La foto (Denim) | ✓ 0,1 s, CLIP + devolución de reglas | ✓ 1,4 s, CLIP + reglas (429) |

  Con Groq sólo se pudo probar una pregunta escrita por el modelo: después el cupo diario se agotó. Las otras quedaron
  probadas por el camino de respaldo, que es justo lo que pasa si mañana no hay cupo.

**3 · El cupo de Groq.** El mensaje del 429 (30/11, 17:10): «tokens per day (TPD): Limit 200000, Used 199251». Es una
ventana móvil de 24 h. La mayoría se gastó hoy en pruebas: `probar_demo.js` corrido desde `localhost` usaba la clave de
Netlify (la función acepta ese origen) y se corrió unas 20 veces. Desde ahora la demo y los scripts de capturas bloquean
`/api/preguntar` salvo `CON_GROQ=1`, y la función pasa los encabezados de cupo (`x-ratelimit-*`). Para las 9 del 01/12:
pegar una clave nueva en Preguntar («usar mi clave»); sin eso, contestan las reglas. Está en el guion, «Antes de entrar».

## 2026-11-30 · Vuelta AD: menos texto en los gráficos de Mis ciclos

La vuelta AB había metido «Hoy 100 % · récord: hoy» en cada fila, «en 2022: 58 %», conclusiones en frase y «50 % = la
mitad que ese año».
- **La leyenda es una tablita:** encabezados una sola vez (HOY · RÉCORD, en etiqueta, sobre el primer gráfico) y cada
  fila con el puesto, el nombre en su color, el % de hoy y el año del récord («1 Jeans baggy 100 % 2024»). Debajo, sólo si
  existe: «Reddit 70 % · Zara: 20 prendas».
- **El orden se ve en el gráfico:** salen las conclusiones. Las líneas van por cuánto cambiaron de 2022 a 2024 (la 1 es
  la que más subió o más cayó), con colores por puesto iguales en los dos gráficos (1 azul, 2 naranja, 3 verde, 4 rosa,
  5 violeta; el violeta, #8a5cd6, no estaba en la paleta y se sumó para este uso), la 1 más gruesa y, al final de cada
  línea, un circulito con su número (si dos quedan pegados, se separan). Quedan el punto lleno en 2024 y el vacío en el
  récord, y el subtítulo «Las 5 que más crecen de tus 15».
- **La línea de arriba:** «Cuánto se buscó cada tendencia en Google, en todo el mundo, de 2010 a 2024. 100 % = su año
  récord. / Ej.: Gamuza, hoy 86 %: un poco menos que en 2016.» El ejemplo se arma con los datos (`mcEjemplo`): la primera
  de «Para entrar» que hoy no está en 100 %; si no hay, la primera de «Para salir». «Un poco menos» desde 80 %, «bastante
  menos» de 45 a 79, «mucho menos» debajo.
- **Control de palabras** (texto del bloque «Tu proyecto» en 1440×900, Mujer · Fast fashion, sin nombres de atributos ni
  números): antes de la vuelta AB, 53; después de la AB, 70 con la primera versión de esta vuelta; **ahora, 52**. Para
  llegar se acortó el ejemplo (el pedido decía «Gamuza hoy está en 86 %: se busca un poco menos que en 2016, su récord»),
  los encabezados van una sola vez, el subtítulo no repite «para entrar» (ya lo dice el título) y Reddit dice «Reddit
  70 %» cuando el proyecto tiene un solo público (el chip ya dice «Mujer»; sin género sigue «Reddit mujeres / hombres»).

## 2026-11-30 · Vuelta AE: «hoy» no es hoy

Lo había marcado Cristian: estamos en 2026 y los datos de búsqueda terminan en 2024 (Reddit en 2025, la pasarela en 2025,
Lyst en Q2-26). Nada que venga de los datos dice «hoy», «ahora», «actual» ni «en este momento»: dice «último dato» o el
año de su fuente.
- **Mis ciclos:** sale el ejemplo de Gamuza; la línea de arriba queda «Cuánto se buscó cada tendencia en Google, en todo
  el mundo, de 2010 a 2024. 100 % = su año récord.». La tablita dice ÚLTIMO DATO y RÉCORD (la columna se ensanchó para
  que entre en un renglón). El punto lleno se llama «Último dato, 2024».
- **En toda la app** se revisaron los textos visibles y los que arma el JS (283 apariciones de las palabras, la mayoría
  nombres de variables o claves internas). Quedaron los «ahora» que no hablan de datos: «Tu look, hasta ahora», «abierto
  ahora», «0 tokens hasta ahora» y los consejos de acción («Producir ahora es competir por precio», «podés empezar a
  diseñarlo ahora»).
- **Groq:** `prompts/prompt_asistente_v10.md` (v9 + la regla: estamos en 2026, lo último medido no es el presente, nunca
  «hoy» para un dato), copiado en `AS_INSTR`; el ejemplo «¿Qué material está de moda ahora?» contesta «Hasta 2024, A era
  la que más subía.». `app/llm/ciclo_datos.md` también lo dice arriba.

| Dónde | Decía | Quedó |
|---|---|---|
| Mis ciclos, línea de arriba | «Ej.: Gamuza, hoy 86 %: un poco menos que en 2016.» | sale (queda sólo «… 100 % = su año récord.») |
| Mis ciclos, encabezado de la tablita | HOY | ÚLTIMO DATO |
| Mis ciclos, cada fila (lector de pantalla) | «Jeans baggy: hoy 100 %, récord 2024» | «último dato (2024) 100 %, récord 2024» |
| Mis ciclos, el punto lleno del gráfico | sin título (se leía como «hoy») | «Último dato, 2024: 86 %» |
| Tarjetas, ficha, Explorar y el porqué de la señal | «hoy 86 % · récord 2016», «Hoy 100 % · récord: hoy» | «último dato 86 % · récord 2016» (tarjetas); «Último dato (2024): 86 % · récord en 2016» (ficha y Explorar); el récord siempre con su año |
| Preguntar, pregunta de ejemplo | «¿Qué está en su récord ahora?» | «¿Qué llegó a su récord en 2024?» |
| Preguntar (reglas), material para un corte | «los materiales que hoy conviene usar» | «los materiales que conviene usar» |
| Preguntar (reglas), récord | «3 de las 65 están hoy en su récord» | «3 de las 65 llegaron a su récord en 2024, el último año medido» |
| Preguntar (reglas), un atributo | «y hoy está en 86 %», «y hoy bajó a…» | «y en 2024 estaba en 86 %», «y en 2024 bajó a…» |
| Preguntar (reglas), Reddit | «En Reddit de mujeres, hoy 100 %» | «En Reddit de mujeres, en 2025: 100 %» |
| Preguntar, ejemplo de conversación | «¿Qué está subiendo más ahora?» … «(+50 puntos)» | «¿Qué creció más hasta 2024?» … «(de 50 % a 100 % de su récord)» |
| Preguntar, una marca (Lyst) | «Hoy #6 · Q2-26» | «Último dato #6 · Q2-26» |
| Texto de Cargo (ficha y Explorar) | «Dos años de retraso, y hoy en bajada.» | «…y en 2024 en bajada.» |
| Explorar, la frase de cada tarjeta | «picó en 2015, cayó, y hoy vuelve a subir» | «…y en 2024 volvía a subir» |
| Explorar, la frase de cada tarjeta | «hoy está quieto, lejos de ese pico» | «en 2024 estaba quieto, lejos de ese pico» |
| Explorar, «último pico · desde entonces» | «ahora» | «en 2024» |
| Acerca de, el modelo | «términos que hoy casi no se buscan» | «…que en 2024 casi no se buscaban» |
| El modelo (K-means), qué mide cada columna | «Nivel: dónde está hoy contra su propio máximo» | «…dónde estaba en el último dato (2023–24)…» |
| Texto de Jeans rectos (Zara, feb-2024) | «hoy funciona como producto de fondo» | «en 2024 funcionaba…» |
| Acerca de, detalle de la fuente Google | «Qué gana y qué pierde terreno hoy» | «Qué ganó y qué perdió terreno de 2022 a 2024» |
| Acerca de, la hipótesis | «en qué etapa está cada atributo hoy» | «…estaba… en el último dato medido (2024)» |
| Lo que se le manda a Groq (AS_INSTR, prompt v10) | sin regla sobre «hoy» | regla nueva: estamos en 2026, lo último medido no es el presente, nunca «hoy/ahora/actual» para un dato |
| Prompt, el ejemplo | «A, la que más sube.» | «Hasta 2024, A era la que más subía.» |

## 2026-11-30 · Vuelta AF: una sola columna, la (i) clara y el racional como presentación

1. **La tablita de Mis ciclos** tenía una columna RÉCORD que, por construcción, era siempre 100 %. Queda una sola
   columna, «De su máximo» (puesto, nombre, % del último dato). La línea de arriba: «Cuánto se buscó cada tendencia en
   Google, en todo el mundo, de 2010 a 2024, frente a su propio máximo (100 %).». Tarjetas: «Búsqueda: 86 % de su
   máximo». La ficha y Explorar dicen además el año del máximo y del último dato.
2. **La (i) de la búsqueda**, en tres renglones: «Google no da cantidad de búsquedas: da una escala de 0 a 100, donde
   100 es el momento en que más se buscó esa palabra. / Cada tendencia tiene su propio 100, así que no se compara una con
   otra. / Cortamos en 2024 porque en 2025 Google cambió la forma de medir.» Las tres (i) de Google (`FUENTE_CORTO` t, gm
   y g) dicen lo mismo. Lo de las 16 búsquedas de moda de referencia queda en `preguntas_probables.md` y en las tablas de
   fuentes.
3. **El racional como presentación** (`app/presentacion/`, «Racional · Making of»; la versión anterior, el making of de
   siete láminas, está en git). Acerca de → «El racional completo» → «Leer el racional →» la abre en la misma pestaña; el
   PDF y GitHub quedan como links chicos debajo; la presentación tiene «← Volver a CICLO» (vuelve a `#racional`). Son 12
   láminas (la vuelta AG pidió 12 como máximo, y se armó directamente así), una idea y 25 palabras como máximo cada una
   (contadas con un script, sin números ni nombres; el cuadro de fuentes es la excepción, porque se copió igual):
   portada · el problema (con WGSN, Tagwalk y Heuritech) · la hipótesis y lo que no afirmamos · los hitos · las fuentes y
   cómo se cruzan · calculado o interpretado · lo que los datos no dicen · la IA · dos recorridos · el sistema y Mis
   ciclos antes y después · del boceto al código · El brief y links. Las notas del presentador (N) traen el detalle del
   racional. Teclado (← →, espacio, Inicio, Fin), click (derecha avanza, izquierda vuelve), F pantalla completa, número de
   lámina, y la lámina de 1920×1080 se escala a la ventana (probado en 1920×1080 y 1440×900). Salieron las cronologías
   de vueltas y las listas de commits. Imágenes nuevas en `app/presentacion/capturas/r_*.webp`, de la app de hoy.
4. **El guion** empieza por la app en vivo (5:30) y sigue con «Leer el racional» y las láminas (7:50), con el camino
   exacto y el tiempo de cada lámina. Las secciones de los criterios 2, 3 y 4 pasaron a «Si preguntan».

Capturas en `diseno/rediseno_2026-11-24/AF/` (Mis ciclos, la (i), una tarjeta, la ficha, Acerca de con el link y las 12
láminas en `laminas/`).

## 2026-11-30 · Vuelta AG: los hitos y el cuadro de datos en la presentación

Cristian (30/11, por mail; copiado en `entregas/entrega_4/devolucion.md`): «sobre la presentación incluyan los hitos
importantes que tuvieron, que repercutieron en la versión final».

- **Una lámina «Hitos»** (la 4, después de la hipótesis; reemplaza a «Qué cambió desde la devolución»), con una línea de
  tiempo de tres hitos, verificados contra `decisiones.md` e `historial.md`:
  - **Octubre · «CICLO no predice»** — «Ningún método predijo: nace el cono.» Impulsó: **IA**. El 13/10 (`decisiones.md`,
    «Tres intentos de salvar la predicción» y «el cono y la ventana»), las pruebas que corrió la IA (cuatro métodos y tres
    intentos más) no le ganaron a repetir el último valor; de ahí salen el cono y la ventana por tipo de marca.
  - **24/11 · «El rediseño»** — «Home que explica y proyecto propio.» Impulsó: **Cátedra** (la devolución de la Entrega 4
    abrió las fases A a I del 24/11: el sistema, el home, el proyecto, Mis ciclos separado de Explorar).
  - **29–30/11 · «Tus ciclos»** — «Gráficos de tu proyecto, menos texto.» Impulsó: **Nosotros** (vueltas X a AD: los
    gráficos de «Para entrar» y «Para salir» salen de tu proyecto, y el texto se cortó).
  Las líneas quedaron más cortas que las del pedido (6 y 7 palabras, en vez de hasta 12) para que la lámina entre en 25
  palabras; el detalle va a las notas. «Quién hizo qué» sigue en «Del boceto al código».
- **La lámina de datos es el cuadro de Acerca de** («Las fuentes de CICLO y cómo se cruzan»), copiado igual a tamaño de
  lámina; la lámina de fuentes que repetía esto y la del esquema se fusionaron (el esquema entra → se calcula → sale pasó
  a «Calculado o interpretado»).
- **12 láminas**: para no pasarse, «Figma a código» y «Proceso y uso de IA» se juntaron en «Del boceto al código», y «Qué
  cambió desde la devolución» se reemplazó por los hitos.
- El guion tiene los hitos en 45 segundos; las notas de la lámina 4, el detalle de cada uno; `preguntas_probables.md`,
  «¿Cuál fue el cambio más importante?». Capturas de las dos láminas en `diseno/rediseno_2026-11-24/AG/`.

## 2026-11-30 · Vuelta AH: Mis ciclos mínimo y el racional como el making of del 16/11

1. **Mis ciclos.** Salen todos los renglones chicos de la leyenda (Reddit, Zara: aparecían en unos sí y en otros no) y,
   en las tarjetas, Reddit y la etapa: queda sólo la búsqueda. Cada fila de la tablita: número, nombre en su color y una
   barrita de 60 px (fondo gris hasta 100 %, relleno del color de la línea hasta el % del último dato) con el número al
   lado (`mcBarra`). Encabezado, una vez: «Último dato · máx. 100 %». La tarjeta: «Búsqueda» + barrita + «86 %». La línea
   de arriba y la (i) quedan como estaban. La etapa y el Reddit siguen en la ficha.
2. **El racional corto** (`app/presentacion/`, 7 láminas, con el formato del making of del 16/11: pocas láminas, capturas
   grandes, casi nada de texto; 20 palabras como máximo por lámina, contadas con un script): portada · de dónde salen los
   datos (el cuadro de Acerca de) · calculado e interpretado (la ficha de Jeans baggy: etapa, búsqueda, Reddit y ventana,
   con su (i), contra los chips de CLIP con la marca «interpretado · CLIP») · una pregunta real (la captura de «¿Cómo está
   Prada?» respondida por gpt-oss-120b en Groq el 30/11 a las 19:30, 5.750 tokens, con qué le mandamos, qué le pedimos y
   qué no puede) · la entrada antes (las tres preguntas de la Entrega 4) y ahora (el home y crear tu proyecto) · Mis
   ciclos antes (Tendencias) y ahora · gracias y links. Debajo de los antes/ahora, «nos pidieron → cambiamos» sacado de
   `devolucion.md`. Salen el problema (Tagwalk), los hitos, el recorrido, el sistema, Figma a código y El brief; lo de
   Figma a código quedó en las notas de la lámina 6 y en `preguntas_probables.md`. La lámina de los hitos que pidió
   Cristian (vuelta AG) salió con este pedido: los hitos quedan en `preguntas_probables.md` («¿Cuál fue el cambio más
   importante?») y en la vuelta AG de este archivo.
3. **El guion:** app en vivo 7 min → Acerca de → «Leer el racional» → 7 láminas en 6 min (tiempo por lámina) → preguntas.

Capturas en `diseno/rediseno_2026-11-24/AH/` (Mis ciclos 1440 y 393, una tarjeta, la ficha y las 7 láminas en
`laminas/`).

## 2026-11-30 · Vuelta AI: la barrita dice todo, el racional en 6 láminas y una recorrida como usuario

1. **Sin 2022 en pantalla.** Verificado antes: las 65 series valen 100 en su máximo entre 2010 y 2024. Ya no aparece
   ningún valor de 2022 en Mis ciclos (leyenda, lectores de pantalla, la franja blanca 2022–2024 y la marca del eje), ni
   en la ficha («en 2022: 58 %») ni en Explorar. El orden por el cambio 2022→2024 se dice sólo en la (i). Queda un 2022
   legítimo: el año de máximo de una tendencia que picó ese año.
2. **La barrita:** la barra entera es su año de más búsquedas (100 %); el relleno, del color de la línea, llega al
   último dato; al lado, el número y, en gris, el año del máximo (`mcBarra(v,col,rec)`). Encabezado «Último dato ·
   máximo». En el gráfico, el punto vacío cae en el año del máximo y el lleno en el último dato: verificado en las 10
   líneas. Línea de arriba: «Cuánto se busca cada tendencia en Google (todo el mundo, 2010–2024), frente a su año de más
   búsquedas (100 %).» La (i), tres renglones («86 % = en el último dato (2024) se buscó un 86 % de lo que se buscó en su
   mejor año. / Cada tendencia se mide contra su propio mejor año, no contra las otras. / Ordenadas por cuánto cambiaron
   entre 2022 y 2024. 2025 no está porque Google cambió la forma de medir.»), igual en los cuadros (i) de Google.
3. **El racional, 6 láminas:** portada · de dónde salen los datos · «Preguntale lo que quieras» (animada: se escribe
   «¿Cómo está Prada?», aparece la respuesta real de gpt-oss-120b guardada del 30/11 y se enciende «Lyst Index»; Google
   Trends y Vogue Runway quedan apagadas porque no las usó; ▶ la repite; no llama a Groq) · la entrada (la de la
   Entrega 4 contra las cuatro partes de hoy) · Mis ciclos y Explorar ciclos lado a lado · gracias. Lo de Cristian (24/11)
   se dice en las láminas 4 y 5. Criterio 2 en las notas de la 3; criterio 4, en las de la 5 y en las preguntas. Para
   entrar en 20 palabras se acortaron dos pies («… lo que te conviene.», «Todo, para cualquiera.»).
   - Se probó también una respuesta real sobre jeans baggy (6.336 tokens) y no se usó: el modelo repite el idioma de
     `ciclo_datos.md` («+50 puntos fuera», «84 % de su pico»), que ya no es el de la pantalla.
4. **Recorrida como usuario** (script que usa la app con proyecto Mujer · Para una marca · Fast fashion y sin proyecto, en
   1440 y 393, tocando la (i), las tarjetas, un nombre de la leyenda, la ficha, Diseñar hasta el final, Explorar con
   búsqueda y «Cambiar», cada ejemplo de Preguntar y la foto, El brief con veredicto, «¿Lo viste venir?», Acerca de y Mi
   cuenta). Sin errores de JavaScript y sin desborde a lo ancho de la página. Arreglado:
   - en las tarjetas de Explorar, «en 2024» no entraba en el celular: dice «0 años» desde su último pico;
   - la ficha decía «100 % de su año de más búsquedas (2024) · último dato, 2024»: ahora «100 %: el último dato (2024)
     es su año de más búsquedas»;
   - los cuadros (i) de Google todavía decían «Google no da cantidad de búsquedas».
   **Para decidir (no se tocó):**
   - *El brief y «¿Lo viste venir?»*: el veredicto dice «+17 puntos en la búsqueda mundial, 2022→2024»; es la regla del
     juego. Propuesta: decirlo en % de su año de más búsquedas, o dejar dicho que es la regla del juego.
   - *Preguntar*: la devolución de reglas de una foto («+12 puntos…») y los datos que recibe el modelo (`ciclo_datos.md`:
     «puntos», «84 % de su pico») están en el idioma viejo, y Groq lo repite. Propuesta: regenerar `ciclo_datos.md` en
     «% de su año de más búsquedas · último dato» y cambiar las frases de `rvDato`.
   - *Explorar, tarjetas en el celular*: tres números chicos (último pico, desde el pico, entre picos) apretados.
     Propuesta: un solo dato por tarjeta.
   - *La ficha en el celular*: el gráfico de capas con cono hasta 2030 y «tu ventana» es denso. Propuesta: en el
     celular, sólo la búsqueda con su último dato y su máximo.
   - *Acerca de, «Cómo se arma una señal»*: la animación de 7 pasos usa «puntos» y es larga para alguien que entra por
     primera vez. Propuesta: tres pasos, con el idioma de Mis ciclos.

Capturas en `diseno/rediseno_2026-11-24/AI/` (Mis ciclos 1440 y 393, hover en Gamuza y Blusa, la (i), una tarjeta y las
6 láminas en `laminas/`).
