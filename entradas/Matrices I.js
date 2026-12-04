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
<h2>MATRICES I: DEFINICIÓN Y OPERACIONES FUNDAMENTALES</h2>
<p>Una <strong>matriz</strong> es un arreglo rectangular de números o elementos organizados en filas y columnas. Se utiliza para ordenar información y realizar cálculos en álgebra, sistemas de ecuaciones, programación, economía y otras áreas.</p>
<p>El tamaño u <strong>orden</strong> de una matriz se expresa como m × n, donde m representa el número de filas y n el número de columnas.</p>

<h3>1. Elementos y notación de una matriz</h3>
<p>Generalmente se representa con una letra mayúscula, como A, y sus elementos se identifican con una letra minúscula y dos índices: a<sub>ij</sub>. El primer índice indica la fila y el segundo la columna.</p>
<div class="formula">
A = [ a<sub>ij</sub> ]<sub>m×n</sub>
</div>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<table>
<tr><th></th><th>Columna 1</th><th>Columna 2</th></tr>
<tr><th>Fila 1</th><td>2</td><td>5</td></tr>
<tr><th>Fila 2</th><td>−1</td><td>3</td></tr>
</table>
<p>La matriz tiene orden 2 × 2. El elemento a<sub>12</sub> es 5 porque está en la fila 1, columna 2.</p>
</div>

<h3>2. Tipos de matrices</h3>
<table>
<tr><th>Tipo</th><th>Definición</th></tr>
<tr><td>Fila</td><td>Tiene una sola fila.</td></tr>
<tr><td>Columna</td><td>Tiene una sola columna.</td></tr>
<tr><td>Rectangular</td><td>El número de filas es diferente al de columnas.</td></tr>
<tr><td>Cuadrada</td><td>Tiene el mismo número de filas y columnas.</td></tr>
<tr><td>Nula o cero</td><td>Todos sus elementos son cero.</td></tr>
<tr><td>Diagonal</td><td>Es cuadrada y los elementos fuera de la diagonal principal son cero.</td></tr>
<tr><td>Escalar</td><td>Es diagonal y todos los elementos de su diagonal principal son iguales.</td></tr>
<tr><td>Identidad</td><td>Es diagonal y tiene unos en la diagonal principal.</td></tr>
<tr><td>Triangular superior</td><td>Los elementos debajo de la diagonal principal son cero.</td></tr>
<tr><td>Triangular inferior</td><td>Los elementos encima de la diagonal principal son cero.</td></tr>
<tr><td>Simétrica</td><td>Es cuadrada y cumple A = A<sup>T</sup>.</td></tr>
</table>
<div class="formula">
Matriz identidad de orden 3: I = [ [1,0,0], [0,1,0], [0,0,1] ]
</div>

<h3>3. Igualdad de matrices</h3>
<p>Dos matrices son iguales cuando tienen el mismo orden y sus elementos correspondientes son iguales.</p>
<div class="ejemplo">
<p>Si A = [ [x, 2], [3, y] ] y B = [ [4, 2], [3, −1] ], entonces A = B implica x = 4 y y = −1.</p>
</div>

<h3>4. Suma y resta de matrices</h3>
<p>Para sumar o restar matrices deben tener exactamente el mismo orden. Se opera cada elemento con el que ocupa la misma posición en la otra matriz.</p>
<div class="formula">A ± B = [ a<sub>ij</sub> ± b<sub>ij</sub> ]</div>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>A = [ [2, 1], [4, −3] ] y B = [ [5, 2], [−1, 6] ]</p>
<p>A + B = [ [2+5, 1+2], [4+(−1), −3+6] ]</p>
<p><strong>A + B = [ [7, 3], [3, 3] ]</strong></p>
<p>A − B = [ [2−5, 1−2], [4−(−1), −3−6] ]</p>
<p><strong>A − B = [ [−3, −1], [5, −9] ]</strong></p>
</div>

<h3>5. Multiplicación por un escalar</h3>
<p>Un escalar es un número que multiplica a todos los elementos de una matriz.</p>
<div class="formula">kA = [ k · a<sub>ij</sub> ]</div>
<div class="ejemplo">
<p>Si A = [ [1, −2], [3, 4] ] y k = 3:</p>
<p>3A = [ [3(1), 3(−2)], [3(3), 3(4)] ]</p>
<p><strong>3A = [ [3, −6], [9, 12] ]</strong></p>
</div>

<h3>6. Multiplicación matricial</h3>
<p>Para multiplicar A · B, el número de columnas de A debe ser igual al número de filas de B. Si A es de orden m × n y B es de orden n × p, el resultado tendrá orden m × p.</p>
<p>Cada elemento del resultado se obtiene multiplicando una fila de la primera matriz por una columna de la segunda y sumando los productos.</p>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>A = [ [1, 2], [3, 1] ] y B = [ [2, 0], [1, 4] ]</p>
<p>Elemento c<sub>11</sub>: (1)(2) + (2)(1) = 4</p>
<p>Elemento c<sub>12</sub>: (1)(0) + (2)(4) = 8</p>
<p>Elemento c<sub>21</sub>: (3)(2) + (1)(1) = 7</p>
<p>Elemento c<sub>22</sub>: (3)(0) + (1)(4) = 4</p>
<p><strong>AB = [ [4, 8], [7, 4] ]</strong></p>
</div>
<p class="nota"><strong>Importante:</strong> en general, AB no es igual a BA. Además, no se pueden multiplicar matrices si sus dimensiones internas no coinciden.</p>

<h3>7. Matriz transpuesta</h3>
<p>La transpuesta de una matriz se obtiene intercambiando sus filas por columnas. Se representa como A<sup>T</sup>.</p>
<div class="formula">(A<sup>T</sup>)<sub>ij</sub> = A<sub>ji</sub></div>
<div class="ejemplo">
<p>A = [ [1, 2, 3], [4, 5, 6] ]</p>
<p>A<sup>T</sup> = [ [1, 4], [2, 5], [3, 6] ]</p>
<p>La matriz original es 2 × 3 y su transpuesta es 3 × 2.</p>
</div>

<h3>8. Matriz inversa de orden 2 × 2</h3>
<p>La inversa de una matriz A es otra matriz que, al multiplicarse por A, produce la matriz identidad. Se representa como A<sup>−1</sup>.</p>
<p>Para una matriz cuadrada de orden 2, primero se calcula su determinante. La inversa existe únicamente cuando el determinante es diferente de cero.</p>
<div class="formula">
Si A = [ [a, b], [c, d] ], entonces:<br>
det(A) = ad − bc<br>
A<sup>−1</sup> = 1/(ad − bc) [ [d, −b], [−c, a] ]
</div>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>A = [ [2, 1], [5, 3] ]</p>
<p>1. Determinante: det(A) = (2)(3) − (1)(5) = 1.</p>
<p>2. Intercambiamos a y d, y cambiamos los signos de b y c.</p>
<p>3. Como el determinante es 1:</p>
<p><strong>A<sup>−1</sup> = [ [3, −1], [−5, 2] ]</strong></p>
</div>
<p class="nota">Si det(A) = 0, la matriz no tiene inversa. Se conoce como matriz singular.</p>

<h3>Conclusión</h3>
<p>Las matrices permiten organizar datos y realizar operaciones de manera ordenada. Comprender sus tipos, dimensiones y operaciones básicas es necesario para estudiar determinantes y resolver sistemas de ecuaciones mediante métodos matriciales.</p>
</section>`;