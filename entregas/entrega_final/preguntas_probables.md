# Las 11 preguntas más probables (Cristian e Iván) · presentación del 01/12

Cada respuesta tiene dos líneas y sale de lo que hace el código, no de lo que nos gustaría que hiciera. Entre
paréntesis, dónde mostrarlo en la app.

**1 · ¿Qué es un punto? ¿Qué quiere decir «50 → 100»?** (Mis ciclos → «Cuánto se buscó cada tendencia en Google» y su (i))
No son cantidades de búsquedas: Google no las da. Es cuánto pesa esa palabra frente a otras 16 búsquedas de moda que
tomamos de referencia, cada año, y se lleva a 100 en su mejor año. «50 → 100» es que en 2022 se buscaba la mitad que en
su año más buscado y en 2024 llegó a su máximo. Cada tendencia se compara sólo con su propia historia, no con otra.

**2 · ¿Por qué los gráficos cambian con el proyecto?** (Mis ciclos → el bloque «Tu proyecto»)
Google no separa por público ni por tipo de marca: las curvas son las mismas para todos. Lo que cambia es cuáles te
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

**11 · ¿Por qué un solo formato de gráfico?** (Mis ciclos → Gana terreno y Pierde terreno)
Lo pidió Iván el 30/11: había gráficos separados y gráficos de varias líneas, todos juntos en una columna. Ahora son dos,
Gana arriba y Pierde abajo, como propuso Cristian, con el mismo eje 2010–2024, alto, ancho, colores y letra, así se
leen igual y se comparan. El resto de la app lo vemos con él: la lista está en `decisiones.md`.
