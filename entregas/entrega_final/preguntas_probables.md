# Las 10 preguntas más probables (Cristian e Iván) · presentación del 01/12

Cada respuesta tiene dos líneas y sale de lo que hace el código, no de lo que nos gustaría que hiciera. Entre
paréntesis, dónde mostrarlo en la app.

**1 · ¿Qué es un punto? ¿Qué quiere decir +50?** (Mis ciclos → «Cómo se lee»)
Cada línea es cuánto pesó el atributo entre las búsquedas de moda en Google, cada año sobre la mediana de 16 búsquedas
de referencia, con 100 en su año más fuerte entre 2010 y 2024. Un punto es el 1 % de ese máximo: +50 es que pasó de 50
a 100 entre 2022 y 2024. No compara atributos entre sí.

**2 · ¿Por qué ganan 29 pero entran 24?** (Mis ciclos → la línea debajo de «Cómo se lee»)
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

**6 · ¿Por qué tantos atributos picaron en 2010?** (Mis ciclos → «Cuándo picó cada uno», el eje dice «≤2010»)
Porque la serie corregida empieza en 2010: un pico ahí quiere decir «2010 o antes». Por eso el eje dice ≤2010 y la
conclusión usa la mediana, que no se deja arrastrar por ese borde.

**7 · ¿Por qué 2025 queda afuera?** (Mis ciclos → el pie de «Cuándo picó cada uno»)
Google cambió cómo mide: en 2026, 69 de 70 series suben a la vez, con una mediana de +99 %. No es moda, es la
medición. Todo se corta en 2024, el último año comparable, y la pantalla lo dice.

**8 · ¿Cómo se decide Entrar, Esperar o Salir?** (Acerca de → 1 · Cómo se arma una señal)
Con una regla fija (`CONSEJO`), no con un modelo: la etapa del atributo cruzada con tu tipo de marca. En el pico, fast
fashion todavía entra («es el último tren») y el lujo espera, porque llegaría tarde. Por tu cuenta, «Esperar» es «Explorar».

**9 · ¿Por qué un K-means y por qué cuatro grupos?** (Acerca de → 4 · El modelo)
Agrupa los 17 atributos que tienen pasarela y búsqueda por cómo se mueven, sin decirle qué es cada etapa. La silhouette
no elige cuatro (k=4 0,30; k=5 0,31): con menos no se distinguen etapas y con más aparecen grupos de uno. Está declarado.

**10 · ¿Qué es «tu ventana»?** (Mis ciclos → la franja de «Cuándo picó cada uno»)
Es hasta cuándo sirve tu decisión según tu categoría (`PERFIL`): fast fashion, 2026; contemporary, 2027; high fashion,
2028; un diseñador emergente, 2030. Ahí no hay puntos: es el tiempo para el que decidís, no un dato.
