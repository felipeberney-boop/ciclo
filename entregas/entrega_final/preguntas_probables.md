# Las 11 preguntas más probables (Cristian e Iván) · presentación del 01/12

Cada respuesta tiene dos líneas y sale de lo que hace el código, no de lo que nos gustaría que hiciera. Entre
paréntesis, dónde mostrarlo en la app.

**1 · ¿Qué es un punto? ¿Qué quiere decir +50?** (Mis ciclos → la línea de fuente debajo de «Gana terreno» y su (i))
Cada línea es cuánto pesó el atributo entre las búsquedas de moda en Google, cada año sobre la mediana de 16 búsquedas
de referencia, con 100 en su año más fuerte entre 2010 y 2024. Un punto es el 1 % de ese máximo: +50 es que pasó de 50
a 100 entre 2022 y 2024. No compara atributos entre sí.

**2 · ¿Por qué ganan 29 pero entran 24?** (no está en la pantalla desde la vuelta V: se contesta de palabra)
Gana / Pierde mira sólo el signo de Google 2022→2024. La señal, en los 13 atributos que están en el K-means, sale de la
etapa cruzada con tu tipo de marca; en el resto, de Google con un margen de ±3 puntos. Reddit se muestra pero no decide.

**3 · ¿Predice o no?** (la ficha → «Cómo se lee · CICLO no predice»)
No. Dice en qué momento está cada atributo (la etapa, del K-means) y qué conviene según tu tipo de marca, con una regla
fija. Lo punteado no es un pronóstico: es cuánto se movió la búsqueda en 224 casos parecidos de la historia.

**4 · ¿Qué hace la IA y qué no?** (Preguntar → «Qué se le mandó al modelo»)
El modelo (gpt-oss-120b en Groq) sólo redacta: recibe métricas ya calculadas y no puede decir un número que no esté
en DATOS. CLIP lee las fotos en el navegador. Ninguno calcula señales ni etapas, y cada mensaje dice quién contestó.

**5 · ¿Por qué no hay género en Google?** (la ficha → la nota sobre el gráfico)
Google Trends y Vogue Runway no separan por género: la búsqueda de «baggy jeans» es una sola. Sólo Reddit se filtra,
porque hay un foro de mujeres y otro de hombres. La pantalla lo dice: no simulamos un filtro que los datos no tienen.

**6 · En «Uno contra otro», ¿qué quiere decir que se crucen?** (Mis ciclos → «Uno contra otro»)
El último año en que una curva pasa a la otra (2010–2024). Cada curva está sobre su propio 100: si Gamuza pasó a Tweed
en 2015, desde entonces la gamuza está más cerca de su máximo que el tweed del suyo. Dice quién está en su momento, no
quién se busca más. Por defecto: la primera de Esperar contra la primera de Entrar de su misma categoría.

**7 · ¿Por qué 2025 queda afuera?** (Mis ciclos → el (i) de la fuente)
Google cambió cómo mide: en 2026, 69 de 70 series suben a la vez, con una mediana de +99 %. No es moda, es la
medición. Todo se corta en 2024, el último año comparable, y la pantalla lo dice.

**8 · ¿Cómo se decide Entrar, Esperar o Salir?** (Acerca de → 1 · Cómo se arma una señal)
Con una regla fija (`CONSEJO`), no con un modelo: la etapa del atributo cruzada con tu tipo de marca. En el pico, fast
fashion todavía entra («es el último tren») y el lujo espera, porque llegaría tarde. Por tu cuenta, «Esperar» es «Explorar».

**9 · ¿Por qué un K-means y por qué cuatro grupos?** (Acerca de → 4 · El modelo)
Agrupa los 17 atributos que tienen pasarela y búsqueda por cómo se mueven, sin decirle qué es cada etapa. La silhouette
no elige cuatro (k=4 0,30; k=5 0,31): con menos no se distinguen etapas y con más aparecen grupos de uno. Está declarado.

**10 · ¿Qué es «tu ventana»?** (la ficha → «Tu ventana», y la línea vertical del gráfico)
Es hasta cuándo sirve tu decisión según tu categoría (`PERFIL`): fast fashion, 2026; contemporary, 2027; high fashion,
2028; un diseñador emergente, 2030. El ± es el error medido de la búsqueda a esa distancia.

**11 · ¿Por qué un solo formato de gráfico?** (Mis ciclos → los tres gráficos, uno arriba de cada grupo)
Lo pidió Iván el 30/11: había gráficos separados y gráficos de varias líneas, todos juntos en una columna. Ahora cada
grupo lleva uno arriba (Gana terreno, Uno contra otro, Pierde terreno), con el mismo eje 2010–2024, alto, ancho, colores
y letra, así se leen igual y se comparan. El resto de la app lo vemos con él: la lista está en `decisiones.md`.
