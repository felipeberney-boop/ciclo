# Las 11 preguntas más probables (Cristian e Iván) · presentación del 01/12

Cada respuesta tiene dos líneas y sale de lo que hace el código, no de lo que nos gustaría que hiciera. Entre
paréntesis, dónde mostrarlo en la app.

**1 · ¿Qué es el 100 %?** (Mis ciclos → la línea de arriba de los gráficos)
El año en que más se buscó esa tendencia, entre 2010 y 2024. Todo se mide contra ese año: 50 % es la mitad de lo que se
buscaba entonces.

**1b · ¿Por qué una tendencia está en 86 % y no en 100 %?** (Mis ciclos → la tablita: ÚLTIMO DATO 86 %, RÉCORD 2016)
Porque 100 % es su récord, y su récord fue otro año. Gamuza picó en 2016; en 2024, el último año medido, se buscaba un
poco menos que ese año: el 86 %. En la línea, el punto vacío es el récord y el lleno, el último dato.

**1c · ¿Por qué no hay cantidades de búsquedas?** (la (i) de arriba)
Porque Google no las da: sólo dice cuánto se buscó algo comparado con otros momentos. Por eso hablamos en porcentaje de su
mejor año.

**1d · ¿Por qué dividen por las búsquedas de moda?** (la (i) de arriba)
Porque cada año se usa más Google y todo parece subir. Lo comparamos con 16 palabras de moda de referencia: si una
tendencia sube más que ellas, sube de verdad.

**1e · ¿Por qué termina en 2024?** (la (i) de arriba)
Porque en 2025 Google cambió la forma de medir: casi todas las palabras saltan a la vez (en 2026, 69 de 70 suben). No es
moda, es la medición. 2024 es el último año que se puede comparar. Reddit sí llega a 2025: no tuvo ese salto, y por eso su
«último dato» es 2025.

**2 · ¿Por qué los gráficos cambian con el proyecto?** (Mis ciclos → el bloque «Tu proyecto»)
Google no separa por público ni por tipo de marca: las curvas son las mismas para todos. Al lado de cada nombre sí
cambia lo que depende de vos: el Reddit de tu público («Reddit 70 %», mujeres u hombres), el catálogo de Zara si sos fast fashion, y
debajo del proyecto las marcas de tu sector con su puesto en Lyst. Lo que cambia es cuáles te
convienen: «Para entrar» sale de tus tarjetas Entrar, y eso depende de la etapa de cada atributo cruzada con tu tipo de
marca. Con fast fashion entran 15 y con high fashion 8: lo que está en su pico (Mocasines) entra para fast fashion y
espera para el lujo. Lo que cae es Salir para casi todos, así que «Para salir» cambia poco.

**3 · ¿Predice o no?** (la ficha → «Cómo se lee · CICLO no predice»)
No. Dice en qué momento está cada atributo (la etapa, del K-means) y qué conviene según tu tipo de marca, con una regla
fija. Lo punteado no es un pronóstico: es cuánto se movió la búsqueda en 224 casos parecidos de la historia.

**4 · ¿Qué hace la IA y qué no?** (Preguntar → «Qué se le mandó al modelo»)
El modelo (gpt-oss-120b en Groq) sólo redacta: recibe métricas ya calculadas y no puede decir un número que no esté
en DATOS. CLIP lee las fotos en el navegador. Ninguno calcula señales ni etapas, y cada mensaje dice quién contestó.

**5 · ¿Por qué no hay género en Google?** (la ficha → la nota sobre el gráfico)
Google Trends y Vogue Runway no separan por género: la búsqueda de «baggy jeans» es una sola. Sólo Reddit se filtra,
porque hay un foro de mujeres y otro de hombres. La pantalla lo dice: no simulamos un filtro que los datos no tienen.

**6 · Si dos curvas se cruzan, ¿qué quiere decir?** (Mis ciclos → Gana o Pierde terreno; «Uno contra otro» ya no se muestra)
El último año en que una curva pasa a la otra (2010–2024). Cada curva está sobre su propio 100: si Gamuza pasó a Tweed
en 2015, desde entonces la gamuza está más cerca de su máximo que el tweed del suyo. Dice quién está en su momento, no
quién se busca más.

**7 · ¿Por qué 2025 queda afuera?** (Mis ciclos → el (i) de la fuente)
Google cambió cómo mide: en 2026, 69 de 70 series suben a la vez, con una mediana de +99 %. No es moda, es la
medición. Todo se corta en 2024, el último año comparable, y la pantalla lo dice.

**8 · ¿Cómo se decide Entrar, Esperar o Salir?** (Acerca de → 1 · Cómo se arma una señal)
Con una regla fija (`CONSEJO`), no con un modelo: la etapa del atributo cruzada con tu tipo de marca. La etapa sale del
K-means en los 13 que tienen pasarela y búsqueda; en los otros 52, sólo de su búsqueda (desde el 30/11), y lo que casi
no se mueve espera. En el pico, fast
fashion todavía entra («es el último tren») y el lujo espera, porque llegaría tarde. Por tu cuenta, «Esperar» es «Explorar».

**9 · ¿Por qué un K-means y por qué cuatro grupos?** (Acerca de → 4 · El modelo)
Agrupa los 17 atributos que tienen pasarela y búsqueda por cómo se mueven, sin decirle qué es cada etapa. La silhouette
no elige cuatro (k=4 0,30; k=5 0,31): con menos no se distinguen etapas y con más aparecen grupos de uno. Está declarado.

**10 · ¿Qué es «tu ventana»?** (la ficha → «Tu ventana», y la línea vertical del gráfico)
Es hasta cuándo sirve tu decisión según tu categoría (`PERFIL`): fast fashion, 2026; contemporary, 2027; high fashion,
2028; un diseñador emergente, 2030. El ± es el error medido de la búsqueda a esa distancia.

**11 · ¿Por qué un solo formato de gráfico?** (Mis ciclos → «Para entrar» y «Para salir»)
Lo pidió Iván el 30/11: había gráficos separados y gráficos de varias líneas, todos juntos en una columna. Ahora son dos,
«Para entrar» arriba y «Para salir» abajo, como propuso Cristian, con el mismo eje 2010–2024, alto, ancho, colores y letra, así se
leen igual y se comparan. El resto de la app lo vemos con él: la lista está en `decisiones.md`.

## ¿De dónde viene esto? Todas las fuentes de la app

Para contestar de cualquier número de la pantalla. En la app, pasar el mouse por un número (o tocarlo) muestra su
fuente; Acerca de → «De dónde es cada dato» tiene la ficha de cada una. Ninguna fuente es de Argentina salvo la marcada.

| Fuente | Qué mide | País | Período | Quién lo produce | Cómo se cruza con el resto | Límite | Dónde se ve |
|---|---|---|---|---|---|---|---|
| Google Trends, búsqueda web (la de los gráficos) | Cuánto pesa la palabra en Google cada año, frente a la mediana de 16 búsquedas de moda de referencia; 100 % = su año récord | Todo el mundo | 2010–2024 (2025 afuera por el salto de medición) | Google; bajado del sitio en septiembre y octubre de 2026 | Por atributo y año: un término en inglés por atributo (65) | En inglés: mide sobre todo lo que se busca en inglés. No son cantidades. No separa por público ni por tipo de marca. Cada atributo se compara sólo con su propio récord | Mis ciclos («Para entrar», «Para salir», tarjetas), la ficha, Explorar, El brief |
| Google Trends, para el K-means | La misma búsqueda, sobre el promedio de 35 búsquedas de moda: nivel 2023–24 y momento | Todo el mundo | 2004–2024 | Google | Entra al K-means con la pasarela, por atributo | Igual que arriba; sólo 17 atributos | La etapa de las tarjetas (13 de 65) |
| Google Trends Argentina | Lo mismo, con 14 términos en español | **Argentina** | 2004–2025 (acá no hubo salto) | Google | Por atributo, para comparar con el mundo | Sólo 14 términos; no entra al modelo | Acerca de |
| Google Shopping | Búsquedas de compra | Todo el mundo, en inglés | 2008–2025 | Google | Por atributo (25 términos) | Valida, no entra al modelo | Acerca de |
| Vogue Runway | Proporción de looks de colección con la etiqueta del atributo; 100 = su máximo | Desfiles de París, Milán, Nueva York, Londres y otras semanas | 2010–2021 etiquetado por Vogue; 2022–2023 leído por CLIP (punteado); 2024–2025, muestra de 20.000 looks por año | Vogue (copia en Hugging Face, traopia/vogue-runway, al 31/03/2023; tonyassi/vogue933k para 2024–25) | Por atributo y año: es la otra capa del K-means | Vogue dejó de etiquetar en 2022: esos años son interpretación de un modelo. Mide pasarela, no venta. Sin género separado | La ficha, Explorar, las fotos de toda la app |
| Reddit, r/femalefashionadvice | Posts cuyo título nombra el término, sobre el total del año; media de 3 años | Sin país (Reddit no lo dice); foro en inglés | 2012–2025 (+2026 hasta octubre) | Reddit, vía Arctic Shift (archivo público) | Por atributo (término en inglés) y año | Inglés y sin país. Sólo términos con 100 posts o más. No entra al modelo: comprueba | Mis ciclos (leyenda y tarjetas, si el proyecto es de mujeres), la ficha, Explorar |
| Reddit, r/malefashionadvice | Lo mismo en el foro de hombres | Sin país; en inglés | 2012–2025 | Reddit, vía Arctic Shift | Por atributo y año | Igual que el de mujeres. Sin «lace» (ahí son cordones) | Mis ciclos (si el proyecto es de hombres), la ficha, Explorar |
| Catálogo de Zara | Prendas del catálogo con ese corte o material | Sin país declarado (zara.com) | Un solo día: 19/02/2024 | Zara; scrape publicado en Kaggle («ZARA Sales») | Por atributo, en 5 de los 65 (amplio, recto, ajustado, cuero, gamuza) | Es una foto de un mes, no una serie. Amplio, recto y ajustado son siluetas de todo el catálogo, no sólo jeans | Mis ciclos (leyenda, si el proyecto es fast fashion), Preguntar |
| H&M | Compras de adultos por artículo | El dataset no lo dice | 2018–2020 | H&M; dataset de Kaggle (H&M Personalized Fashion Recommendations) | No está cruzado por atributo en la app | Es contexto; no entra al modelo ni aparece en Mis ciclos | Acerca de |
| Amazon | Reseñas de ropa que nombran el término | amazon.com (Estados Unidos) | 2012–2023 | McAuley Lab, UCSD (Amazon Reviews 2023) | Por atributo, cambio 2019→2022 | Valida, no entra al modelo | Acerca de |
| Lyst Index | Puesto de cada marca en el ranking trimestral | Global | Q1-18 a Q2-26 | Lyst; transcrito a mano | Por marca, no por atributo | En Q1-26 cambió la fórmula: se compara dentro de cada tramo. Sólo el top 20 | Mis ciclos (puesto de las marcas del sector, contemporary y high fashion), Preguntar, Acerca de |
| Lyst, informes anuales | Crecimientos que publica Lyst | Global | Un dato por año | Lyst | Por atributo, cuando Lyst lo nombra | 19 señales, cada una con su link; no entra al modelo | Acerca de |
| K-means de CICLO | La etapa: en ascenso, pico, saturada o en retorno | — | Pasarela hasta 2025, búsqueda hasta 2024 | Nosotros, en el navegador | Junta pasarela y búsqueda de 17 atributos | Dice dónde está, no adónde va | La etapa en tarjetas y ficha |
| Etapa por la búsqueda (desde el 30/11) | La etapa de los 52 atributos sin pasarela, con su búsqueda sola | Todo el mundo | 2010–2024 | Nosotros: una regla fija (`etapaBusqueda`) | Por atributo; decide la misma tabla por tipo de marca | Más pobre que el K-means: no ve la pasarela. Umbrales elegidos, no ajustados | La etapa en tarjetas y ficha |
| El cono | Cuánto se movió de verdad la búsqueda a cada distancia | Todo el mundo | 224 tramos de 2004–2024 | Nosotros | Se aplica a la curva de cada atributo | No es un pronóstico | La ficha y Explorar (lo punteado) |
| CLIP (OpenAI, ViT-B/32) | Qué atributos ve en una foto y looks parecidos | — | 14.000 looks de Vogue, 2010–2023 | OpenAI; corre en tu navegador | Por los 17 atributos que reconoce | Interpretación, no medición | Preguntar |
| gpt-oss-120b en Groq | Redacta la respuesta escrita | — | — | OpenAI (modelo), Groq (servicio) | Recibe métricas ya calculadas, nunca una fila de datos | No calcula nada: sólo escribe | Preguntar |

## El detalle largo de cada fuente

En la pantalla, la (i) de cada dato muestra tres renglones. Si preguntan más, esto es lo que hay detrás (sale de
`FUENTE_INFO`, en `app/index.html`). Ojo con Reddit: también va en % de su año récord, pero su récord puede ser 2025
(Reddit no tuvo el salto de medición de Google).

| Fuente | De dónde viene | Cómo lo procesamos | Qué sacamos |
|---|---|---|---|
| Google Trends · búsqueda mundial | Google Trends, «todo el mundo», búsqueda web, con los términos en inglés. 65 series bajadas del sitio entre septiembre y octubre de 2026, 2004–2025. Términos de servicio de Google, uso académico. | Promedio de cada año. Cada término se divide por el promedio de 35 búsquedas de moda de ese mismo año: así se descuenta que Google crezca o cambie cómo mide. 2025 y 2026 quedan afuera por el salto de medición de Google. | Cuánto se busca cada atributo frente a su máximo y si gana o pierde terreno. Entra al K-means. |
| Google Trends · búsqueda mundial | Google Trends, «todo el mundo», búsqueda web, con los términos en inglés, 2010–2024. | Cada año, la búsqueda del término sobre la mediana de 16 búsquedas de moda de referencia, y 100 en su mejor año desde 2010. La resta 2024 menos 2022 son los puntos ganados o perdidos. | Qué gana y qué pierde terreno hoy. Es la señal cuando un atributo no tiene etapa del K-means. |
| Vogue Runway · looks de colección | Dataset traopia/vogue-runway (Hugging Face): una copia de Vogue Runway al 31/03/2023, con 1,28 M fotos de desfile de París, Milán, Nueva York, Londres y otras semanas de la moda, su casa, temporada, etiquetas y el vector CLIP de cada foto. Las fotos se enlazan, nunca se bajan. | Proporción de looks de colección del año que tienen la etiqueta del atributo (sin novias); 100 es su máximo. Desde 2022 Vogue dejó de etiquetar: esos años los lee un clasificador CLIP entrenado con las etiquetas de 2010–2021 (va punteado). 2024 y 2025 salen de otro dataset (tonyassi/vogue933k): una muestra de 20.000 looks por año, empalmada sobre 2022–2023; sólo se muestran si su margen de error es chico. | Cuánto aparece el atributo en los desfiles y si sube o baja. Entra al K-means. |
| Lyst Index | Lyst Index, el ranking trimestral y global de marcas de Lyst, transcrito a mano del sitio: Q1-18 a Q2-26, 55 marcas. | El puesto de cada marca en cada trimestre. En Q1-26 Lyst cambió la fórmula, así que las comparaciones se hacen dentro de cada tramo. | Si una marca sube o baja en el interés. No entra al modelo: se cruza por marca. |
| Reddit · r/femalefashionadvice, vía Arctic Shift | Arctic Shift, un archivo público de Reddit: todos los títulos de r/femalefashionadvice, un foro en inglés, 2012–2025. Sin país: Reddit no dice de dónde es cada usuario (bajados en septiembre, octubre y noviembre de 2026). Sólo se guardan los conteos. | Posts del año cuyo título nombra el término (palabra entera), sobre el total de posts del año; media de 3 años; 100 es su máximo. Entran los términos con 100 posts o más. | Si se habla más o menos del atributo. No entra al modelo: lo comprueba. |
| Reddit · r/malefashionadvice, vía Arctic Shift | Arctic Shift, un archivo público de Reddit: todos los títulos de r/malefashionadvice, un foro en inglés, 2012–2025. Sin país: Reddit no dice de dónde es cada usuario (581.184 posts, bajados el 17/11/2026). Sólo se guardan los conteos. | Igual que la serie de mujeres: posts que nombran el término sobre el total del año, media de 3 años, 100 es su máximo. Sin «lace», que ahí son cordones. | Si los hombres hablan más o menos del atributo. No entra al modelo: lo comprueba. |
| Catálogo de Zara | «ZARA Sales» (Kaggle): un scrape de zara.com del 19/02/2024, 228 prendas. | Atributos leídos en el nombre y la descripción de cada prenda (corte, material). | Qué tenía una fast fashion en la góndola ese mes. Es una foto, no una serie. |
| K-means de CICLO (k = 4) | El modelo de CICLO, sobre la pasarela (hasta 2025) y la búsqueda (hasta 2024) de 17 atributos. | Cuatro variables estandarizadas (nivel y momento de cada capa) y k = 4 grupos; cada grupo toma el nombre de la etapa teórica más cercana. Corre en tu navegador. | La etapa de cada atributo: en ascenso, pico, saturada o en retorno. |
| Google Trends · Argentina | Google Trends Argentina, 14 términos en español, 2004–2025 (septiembre de 2026). | Promedio de cada año; Argentina no tuvo el salto de medición de 2025. | Si acá un atributo va antes o después que afuera. No entra al modelo. |
| El cono de CICLO | Nuestra propia historia de búsqueda, 2004–2024: 224 tramos de 1 a 5 años. | Cuánto se movió de verdad la búsqueda a cada distancia: mediana y percentiles. | La escala del movimiento posible hasta tu ventana. No es un pronóstico. |
| Google Shopping · búsqueda de compra | Google Trends, propiedad Shopping (búsquedas de compra), todo el mundo, en inglés, 25 términos, 2008–2025 (22/09/2026). | Promedio de cada año y cambio entre 2021–22 y 2024–25. | Si la intención de compra acompaña a la etapa. Valida el modelo; no entra. |
| Amazon · reseñas de ropa | Amazon Reviews 2023 (McAuley Lab, UCSD): una muestra de 1,1 M de reseñas de indumentaria de amazon.com, 2012–2023. | Reseñas del año que nombran el término, sobre el total; cambio entre 2019 y 2022. | Si el consumo masivo confirma lo que dice el modelo. Valida; no entra. |
| H&M · compras | H&M Personalized Fashion Recommendations (Kaggle): 31,8 M transacciones de 2018 a 2020; usamos las 30,6 M de adultos. El dataset no dice de qué país son las compras. | Compras por atributo y por mes, leídas del tipo y la descripción de cada artículo. | Qué compra el mercado masivo. Es contexto: no entra al modelo. |
| Lyst · informes anuales | Los informes anuales de Lyst (Year in Fashion y similares), 19 señales cargadas a mano, cada una con su link. | El porcentaje que publica Lyst, tal cual, con el año y la fuente. | Un jurado externo que no vio nuestras cuentas. No entra al modelo. |
| CLIP · lectura de imagen | CLIP ViT-B/32 (OpenAI), un modelo que relaciona fotos y textos, corriendo en tu navegador con 14.000 looks de Vogue de 2010 a 2023. | Compara la foto con textos de los 17 atributos y con los looks; los umbrales se calibraron contra las etiquetas de Vogue. | Qué atributos ve en una foto y looks parecidos. Es interpretación, no medición. |

**¿Y si la IA no contesta?** (Preguntar)
Contestan las reglas de CICLO, por escrito y con los mismos datos: si Groq tarda más de 12 segundos, no tiene cupo o no
hay internet. El pie de la respuesta dice quién contestó. Lo que no tenemos (una marca fuera de Lyst, algo sin serie) lo
decimos en una línea y proponemos algo parecido.

**¿Por qué los datos llegan a 2024 si estamos en 2026?** (Mis ciclos → «de 2010 a 2024»)
Porque en 2025 Google cambió la forma de medir y casi todo salta a la vez: 2024 es el último año que se puede comparar.
Por eso la app nunca dice «hoy»: dice «último dato» o el año. Reddit llega a 2025, la pasarela a 2025 y Lyst a mitad de
2026, y cada una dice hasta cuándo. Con los datos de 2025 corregidos, CICLO se actualizaría solo.

**¿Contra qué se mide la búsqueda?** (lo que antes decía la (i); ahora sólo acá y en la tabla de fuentes)
Cada año, la búsqueda de la palabra se compara con otras 16 búsquedas de moda de referencia, para que no cuente que cada
año se usa más Google. Después se lleva a 100 en su mejor año entre 2010 y 2024.

**¿Cuál fue el cambio más importante?** (presentación → lámina 4, «Hitos»)
Aceptar que CICLO no predice (octubre): ningún método le ganó a repetir el último valor, así que la app pasó de anticipar
a leer en qué etapa está cada atributo, con el cono como escala y no como pronóstico. Todo lo demás se ordenó alrededor de
eso: el rediseño del 24/11 y, al final, que los gráficos salgan de tu proyecto.

**¿Cómo pasaron de Figma a código?** (criterio 4; notas de la lámina 6 del racional)
Los bocetos están en Figma con fecha (25/08 y 05/10). La app no se construyó leyendo el Figma: se escribió en código con
Claude Code; el MCP de Figma se usó para subir capturas y, el 03/11, para reconstruir el sistema en Figma desde el código.
Se decidió en código lo que el Figma no tenía: los estados de lo que se toca, el celular a 393 px, la carga del modelo de
imágenes, los errores (Groq sin respuesta o sin cupo, una foto que CLIP no reconoce, un atributo sin serie), el modo sin
red y el proyecto guardado en el navegador. La diferencia más grande: fondo blanco, fotos de pasarela a sangre y la letra
del sistema.

**¿Qué es el 86 %?** (Mis ciclos → la barrita y la (i))
Que en el último dato (2024) esa tendencia se buscó un 86 % de lo que se buscó en su mejor año. La barra entera es ese
mejor año (100 %), con el año en gris al lado; en la línea, el punto vacío es el máximo y el lleno, el último dato. Cada
tendencia se mide contra su propio mejor año, no contra las otras. Las cinco de cada gráfico van ordenadas por cuánto
cambiaron entre 2022 y 2024.

**¿Qué es calculado y qué interpretado?** (criterio 2; notas de la lámina 3 del racional)
Lo calculado (la etapa del K-means, la búsqueda en Google, el Reddit del público, la ventana) lleva su (i) con la fuente.
Lo que interpreta una IA lleva su marca: los chips de CLIP dicen «interpretado · CLIP» con borde punteado, la pasarela de
2022 a 2025 va punteada y lo que escribe el modelo dice al pie quién contestó y cuántos tokens usó.
