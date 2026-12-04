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
<h2>MATRICES III: SISTEMAS DE ECUACIONES LINEALES</h2>
<p>Un <strong>sistema de ecuaciones lineales</strong> es un conjunto de dos o más ecuaciones que comparten variables. Resolverlo significa encontrar los valores de las incógnitas que cumplen todas las ecuaciones al mismo tiempo.</p>
<p>Las matrices permiten representar estos sistemas y resolverlos mediante operaciones elementales sobre filas.</p>

<h3>1. Representación matricial de un sistema</h3>
<p>Un sistema puede escribirse como AX = B, donde A contiene los coeficientes, X representa las incógnitas y B contiene los términos independientes.</p>
<div class="formula">
a<sub>11</sub>x + a<sub>12</sub>y = b<sub>1</sub><br>
a<sub>21</sub>x + a<sub>22</sub>y = b<sub>2</sub>
</div>

<h3>2. Matriz aumentada o expandida</h3>
<p>La matriz aumentada reúne los coeficientes de las incógnitas y los términos independientes. Se utiliza una línea vertical para separar ambas partes.</p>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>Sistema:</p>
<p>x + y = 5</p>
<p>2x − y = 1</p>
<p>Su matriz aumentada es:</p>
<div class="formula">
[ 1   1 | 5 ]<br>
[ 2  −1 | 1 ]
</div>
</div>

<h3>3. Operaciones elementales por filas</h3>
<p>Los métodos de Gauss y Gauss-Jordan utilizan tres operaciones que no cambian el conjunto de soluciones del sistema:</p>
<ol>
<li><strong>Intercambio:</strong> cambiar de posición dos filas (F<sub>i</sub> ↔ F<sub>j</sub>).</li>
<li><strong>Multiplicación:</strong> multiplicar una fila por un número diferente de cero (F<sub>i</sub> → kF<sub>i</sub>).</li>
<li><strong>Reemplazo:</strong> sumar a una fila un múltiplo de otra (F<sub>i</sub> → F<sub>i</sub> + kF<sub>j</sub>).</li>
</ol>

<h3>4. Método de eliminación de Gauss</h3>
<p>El método de Gauss transforma la matriz aumentada en una forma escalonada. Su objetivo es obtener ceros debajo de los pivotes para después resolver las incógnitas mediante sustitución regresiva.</p>
<div class="ejemplo">
<strong>Ejemplo paso a paso:</strong>
<p>Sistema: x + y = 5; 2x − y = 1.</p>
<p><strong>Paso 1.</strong> Escribimos la matriz aumentada:</p>
<div class="formula">[ 1   1 | 5 ]<br>[ 2  −1 | 1 ]</div>
<p><strong>Paso 2.</strong> Hacemos F<sub>2</sub> → F<sub>2</sub> − 2F<sub>1</sub>:</p>
<div class="formula">[ 1   1 | 5 ]<br>[ 0  −3 | −9 ]</div>
<p><strong>Paso 3.</strong> La segunda fila representa −3y = −9, por lo tanto y = 3.</p>
<p><strong>Paso 4.</strong> Sustituimos en la primera ecuación: x + 3 = 5, entonces x = 2.</p>
<p><strong>Solución: x = 2, y = 3.</strong></p>
</div>

<h3>5. Método de Gauss-Jordan</h3>
<p>Gauss-Jordan continúa el proceso de eliminación hasta obtener una matriz escalonada reducida. Esto significa que cada pivote es 1 y que en su columna los demás elementos son cero. Así se leen directamente las soluciones.</p>
<div class="ejemplo">
<strong>Ejemplo con el mismo sistema:</strong>
<p>Partimos de la matriz aumentada:</p>
<div class="formula">[ 1   1 | 5 ]<br>[ 2  −1 | 1 ]</div>
<p><strong>Paso 1.</strong> F<sub>2</sub> → F<sub>2</sub> − 2F<sub>1</sub>:</p>
<div class="formula">[ 1   1 | 5 ]<br>[ 0  −3 | −9 ]</div>
<p><strong>Paso 2.</strong> F<sub>2</sub> → (−1/3)F<sub>2</sub>:</p>
<div class="formula">[ 1   1 | 5 ]<br>[ 0   1 | 3 ]</div>
<p><strong>Paso 3.</strong> F<sub>1</sub> → F<sub>1</sub> − F<sub>2</sub>:</p>
<div class="formula">[ 1   0 | 2 ]<br>[ 0   1 | 3 ]</div>
<p>La matriz muestra directamente que <strong>x = 2 y y = 3.</strong></p>
</div>

<h3>6. Diferencias entre Gauss y Gauss-Jordan</h3>
<table>
<tr><th>Método de Gauss</th><th>Método de Gauss-Jordan</th></tr>
<tr><td>Llega a una forma escalonada.</td><td>Llega a una forma escalonada reducida.</td></tr>
<tr><td>Elimina los elementos debajo de los pivotes.</td><td>Elimina los elementos debajo y encima de los pivotes.</td></tr>
<tr><td>Generalmente requiere sustitución regresiva.</td><td>Permite leer las soluciones directamente.</td></tr>
</table>

<h3>7. Tipos de solución de un sistema</h3>
<ul>
<li><strong>Solución única:</strong> existe un solo conjunto de valores que satisface todas las ecuaciones.</li>
<li><strong>Infinitas soluciones:</strong> las ecuaciones representan condiciones compatibles que dejan variables libres.</li>
<li><strong>Sin solución:</strong> aparece una contradicción, por ejemplo 0 = 5.</li>
</ul>
<p class="nota">Durante la eliminación, una fila como [0  0 | 5] indica que el sistema es incompatible. Una fila [0  0 | 0] no genera contradicción y puede indicar una variable libre.</p>

<h3>Conclusión</h3>
<p>La matriz aumentada facilita la organización de un sistema lineal. Gauss y Gauss-Jordan utilizan operaciones elementales para simplificarlo; la diferencia principal es hasta dónde se realiza la eliminación antes de obtener las soluciones.</p>
</section>`;