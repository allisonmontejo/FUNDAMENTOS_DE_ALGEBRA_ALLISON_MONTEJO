contenidoEntrada = `

<style>
    .matrices-entry { line-height: 1.65; }
    .matrices-entry h2 { color: #d66aa6; border-bottom: 2px solid #d66aa6; padding-bottom: 8px; }
    .matrices-entry h3 { color: #a66bc4; margin-top: 26px; }
    .matrices-entry h4 { color: #c477a9; margin-bottom: 6px; }
    .matrices-entry .formula { background: rgba(166,107,196,.12); border-left: 4px solid #a66bc4; padding: 12px; margin: 12px 0; overflow-x: auto; }
    .matrices-entry .ejemplo { border: 1px solid #d7b5df; border-radius: 10px; padding: 12px; margin: 14px 0; }
    .matrices-entry table { width: 100%; border-collapse: collapse; margin: 14px 0; }
    .matrices-entry th, .matrices-entry td { border: 1px solid #c9b5d0; padding: 8px; text-align: center; }
    .matrices-entry th { background: #70428c; color: white; }
    .matrices-entry .nota { background: rgba(214,106,166,.10); padding: 10px 14px; border-radius: 8px; }
</style>

<section class="matrices-entry">
<h2>MATRICES IV: APLICACIONES Y MÉTODOS AVANZADOS</h2>
<p>En esta entrada se estudian métodos que amplían el uso de las matrices para resolver sistemas y ecuaciones. Se incluyen la inversa de matrices de orden n × n, la regla de Cramer, las ecuaciones cuadráticas y las ecuaciones matriciales.</p>

<h3>1. Matriz inversa de orden n × n</h3>
<p>Una matriz cuadrada A es invertible cuando existe otra matriz A<sup>−1</sup> que cumple:</p>
<div class="formula">A · A<sup>−1</sup> = A<sup>−1</sup> · A = I</div>
<p>La matriz inversa existe únicamente si det(A) es diferente de cero. Para calcularla mediante Gauss-Jordan, se coloca la matriz A junto a la matriz identidad del mismo orden.</p>
<div class="formula">[ A | I ] → [ I | A<sup>−1</sup> ]</div>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>A = [ [1, 2], [3, 5] ]. Formamos la matriz aumentada:</p>
<div class="formula">[ 1  2 | 1  0 ]<br>[ 3  5 | 0  1 ]</div>
<p><strong>Paso 1.</strong> F<sub>2</sub> → F<sub>2</sub> − 3F<sub>1</sub>:</p>
<div class="formula">[ 1   2 |  1  0 ]<br>[ 0  −1 | −3  1 ]</div>
<p><strong>Paso 2.</strong> F<sub>2</sub> → −F<sub>2</sub>:</p>
<div class="formula">[ 1  2 | 1  0 ]<br>[ 0  1 | 3 −1 ]</div>
<p><strong>Paso 3.</strong> F<sub>1</sub> → F<sub>1</sub> − 2F<sub>2</sub>:</p>
<div class="formula">[ 1  0 | −5  2 ]<br>[ 0  1 |  3 −1 ]</div>
<p>Por lo tanto:</p>
<p><strong>A<sup>−1</sup> = [ [−5, 2], [3, −1] ]</strong></p>
</div>
<p class="nota">Si al intentar convertir el lado izquierdo en la identidad no se puede obtener un pivote para cada fila y columna, la matriz no es invertible.</p>

<h3>2. Regla de Cramer</h3>
<p>La regla de Cramer permite resolver sistemas cuadrados de n ecuaciones con n incógnitas mediante determinantes. Se puede aplicar cuando el determinante de la matriz de coeficientes es diferente de cero.</p>
<div class="formula">
D = det(A)<br>
x<sub>i</sub> = D<sub>i</sub> / D
</div>
<p>Para calcular D<sub>i</sub>, se sustituye la columna de los coeficientes de la incógnita correspondiente por la columna de términos independientes y se calcula el nuevo determinante.</p>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>Sistema:</p>
<p>2x + y = 5</p>
<p>x − y = 1</p>
<p><strong>Paso 1. Determinante principal:</strong></p>
<p>D = | [ [2, 1], [1, −1] ] | = (2)(−1) − (1)(1) = −3</p>
<p><strong>Paso 2. Determinante de x:</strong></p>
<p>D<sub>x</sub> = | [ [5, 1], [1, −1] ] | = (5)(−1) − (1)(1) = −6</p>
<p><strong>Paso 3. Determinante de y:</strong></p>
<p>D<sub>y</sub> = | [ [2, 5], [1, 1] ] | = (2)(1) − (5)(1) = −3</p>
<p><strong>Paso 4. Calculamos las incógnitas:</strong></p>
<p>x = D<sub>x</sub>/D = (−6)/(−3) = 2</p>
<p>y = D<sub>y</sub>/D = (−3)/(−3) = 1</p>
<p><strong>Solución: x = 2, y = 1.</strong></p>
</div>
<p class="nota">Si D = 0, la regla de Cramer no permite obtener una solución única. El sistema debe analizarse con otro método.</p>

<h3>3. Ecuaciones cuadráticas</h3>
<p>Una ecuación cuadrática o de segundo grado es una ecuación en la que la mayor potencia de la incógnita es 2. Su forma general es:</p>
<div class="formula">ax² + bx + c = 0, con a ≠ 0</div>
<p>Se puede resolver mediante factorización, completando el cuadrado o utilizando la fórmula general.</p>
<div class="formula">
x = (−b ± √(b² − 4ac)) / 2a
</div>
<p>La expresión dentro de la raíz se llama <strong>discriminante</strong>:</p>
<div class="formula">Δ = b² − 4ac</div>
<table>
<tr><th>Discriminante</th><th>Tipo de soluciones reales</th></tr>
<tr><td>Δ &gt; 0</td><td>Dos soluciones reales diferentes.</td></tr>
<tr><td>Δ = 0</td><td>Una solución real doble.</td></tr>
<tr><td>Δ &lt; 0</td><td>No existen soluciones reales; hay dos soluciones complejas conjugadas.</td></tr>
</table>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>Resolver x² − 5x + 6 = 0.</p>
<p>Identificamos: a = 1, b = −5, c = 6.</p>
<p>Δ = (−5)² − 4(1)(6) = 25 − 24 = 1.</p>
<p>x = (5 ± √1)/2.</p>
<p>x<sub>1</sub> = (5 + 1)/2 = 3.</p>
<p>x<sub>2</sub> = (5 − 1)/2 = 2.</p>
<p><strong>Soluciones: x = 3 y x = 2.</strong></p>
</div>

<h3>4. Ecuaciones matriciales</h3>
<p>Una ecuación matricial es una igualdad en la que aparecen matrices y una o más matrices desconocidas. Para resolverla se aplican las operaciones matriciales respetando el orden de la multiplicación.</p>
<p>Una forma común es:</p>
<div class="formula">AX = B</div>
<p>Si A es cuadrada e invertible, se multiplica por A<sup>−1</sup> a la izquierda de ambos lados:</p>
<div class="formula">A<sup>−1</sup>AX = A<sup>−1</sup>B<br>
IX = A<sup>−1</sup>B<br>
<strong>X = A<sup>−1</sup>B</strong></div>
<div class="ejemplo">
<strong>Ejemplo sencillo:</strong>
<p>2X = [ [4, 2], [6, 8] ]</p>
<p>Dividimos cada elemento entre 2:</p>
<p><strong>X = [ [2, 1], [3, 4] ]</strong></p>
</div>
<p>Otra forma es AX + C = B. Primero se despeja AX = B − C y después, si A tiene inversa, se obtiene X = A<sup>−1</sup>(B − C).</p>
<p class="nota"><strong>Importante:</strong> la multiplicación de matrices no es conmutativa. En general, A<sup>−1</sup>B no es igual a BA<sup>−1</sup>. Por eso se debe respetar el lado por el que se multiplica.</p>

<h3>5. ¿Qué método conviene utilizar?</h3>
<table>
<tr><th>Situación</th><th>Método</th></tr>
<tr><td>Se necesita encontrar la inversa de una matriz cuadrada.</td><td>Gauss-Jordan con [A | I].</td></tr>
<tr><td>Se quiere resolver un sistema cuadrado con determinante distinto de cero.</td><td>Regla de Cramer.</td></tr>
<tr><td>Se tiene una ecuación de segundo grado.</td><td>Factorización o fórmula general.</td></tr>
<tr><td>Se necesita despejar una matriz X en AX = B.</td><td>Multiplicar por A<sup>−1</sup> a la izquierda.</td></tr>
</table>

<h3>Conclusión</h3>
<p>La inversa y los determinantes permiten resolver ecuaciones matriciales y sistemas lineales. La regla de Cramer ofrece una alternativa basada en determinantes, mientras que la fórmula general resuelve ecuaciones cuadráticas. Elegir el método correcto depende de la forma y las condiciones del problema.</p>
</section>`;