# Las 11 preguntas más probables (Cristian e Iván) · presentación del 01/12

Cada respuesta tiene dos líneas y sale de lo que hace el código, no de lo que nos gustaría que hiciera. Entre
paréntesis, dónde mostrarlo en la app.

**1 · ¿Qué quiere decir «58 % → 86 %»?** (Mis ciclos → «Cuánto se buscó cada tendencia en Google» y su (i))
Es cuánto se buscó en 2022 y en 2024, en porcentaje de su año récord entre 2010 y 2024. Gamuza: en 2022, el 58 % de lo
que se buscaba en 2016, su récord; en 2024, el 86 %. No son cantidades de búsquedas (Google no las da): es cuánto pesa la
palabra frente a otras 16 búsquedas de moda. Cada tendencia se compara con su propio récord, no con otra.

**2 · ¿Por qué los gráficos cambian con el proyecto?** (Mis ciclos → el bloque «Tu proyecto»)
Google no separa por público ni por tipo de marca: las curvas son las mismas para todos. Al lado de cada nombre sí
cambia lo que depende de vos: el Reddit de tu público (mujeres u hombres), el catálogo de Zara si sos fast fashion, y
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

