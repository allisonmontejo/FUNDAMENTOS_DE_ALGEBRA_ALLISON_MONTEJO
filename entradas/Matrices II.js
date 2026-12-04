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
<h2>MATRICES II: DETERMINANTES</h2>
<p>El <strong>determinante</strong> es un número que se obtiene a partir de una matriz cuadrada. Se utiliza para saber si una matriz tiene inversa, resolver sistemas de ecuaciones y estudiar propiedades de las matrices.</p>
<p>Se representa como det(A) o |A|. Solo las matrices cuadradas tienen determinante.</p>

<h3>1. Determinante de una matriz 2 × 2</h3>
<p>Para calcular el determinante de una matriz de orden 2, se multiplica la diagonal principal y se resta el producto de la diagonal secundaria.</p>
<div class="formula">
A = [ [a, b], [c, d] ]<br>
det(A) = ad − bc
</div>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>A = [ [4, 2], [3, 5] ]</p>
<p>Determinante = (4)(5) − (2)(3)</p>
<p>= 20 − 6</p>
<p><strong>det(A) = 14</strong></p>
</div>

<h3>2. Determinante de una matriz 3 × 3: regla de Sarrus</h3>
<p>La regla de Sarrus permite calcular el determinante de una matriz 3 × 3. Se repiten las dos primeras columnas a la derecha de la matriz. Después se suman los productos de las diagonales descendentes y se restan los productos de las diagonales ascendentes.</p>
<div class="formula">
Para A = [ [a,b,c], [d,e,f], [g,h,i] ]:<br>
det(A) = aei + bfg + cdh − ceg − bdi − afh
</div>
<div class="ejemplo">
<strong>Ejemplo:</strong>
<p>A = [ [1, 2, 3], [0, 4, 5], [1, 0, 6] ]</p>
<p><strong>Diagonales descendentes:</strong></p>
<p>(1)(4)(6) + (2)(5)(1) + (3)(0)(0) = 24 + 10 + 0 = 34</p>
<p><strong>Diagonales ascendentes:</strong></p>
<p>(3)(4)(1) + (2)(0)(6) + (1)(5)(0) = 12 + 0 + 0 = 12</p>
<p>det(A) = 34 − 12</p>
<p><strong>det(A) = 22</strong></p>
</div>
<p class="nota"><strong>Atención:</strong> la regla de Sarrus se utiliza únicamente para matrices 3 × 3. No se aplica directamente a matrices de orden 4 × 4 o superior.</p>

<h3>3. Menores de una matriz</h3>
<p>El menor M<sub>ij</sub> de un elemento es el determinante de la matriz que queda al eliminar la fila i y la columna j donde se encuentra ese elemento.</p>
<div class="ejemplo">
<p>En una matriz 3 × 3, para obtener M<sub>12</sub> se elimina la primera fila y la segunda columna. El determinante de la matriz 2 × 2 restante es el menor buscado.</p>
</div>

<h3>4. Cofactores</h3>
<p>El cofactor de un elemento se obtiene multiplicando su menor por un signo que depende de su posición.</p>
<div class="formula">
C<sub>ij</sub> = (−1)<sup>i+j</sup> M<sub>ij</sub>
</div>
<p>Los signos de los cofactores siguen este patrón:</p>
<table>
<tr><th>+</th><th>−</th><th>+</th><th>−</th></tr>
<tr><th>−</th><th>+</th><th>−</th><th>+</th></tr>
<tr><th>+</th><th>−</th><th>+</th><th>−</th></tr>
<tr><th>−</th><th>+</th><th>−</th><th>+</th></tr>
</table>

<h3>5. Expansión por cofactores (matrices n × n)</h3>
<p>El determinante de una matriz cuadrada de cualquier orden puede calcularse desarrollando una fila o una columna. Se multiplica cada elemento de esa fila o columna por su cofactor y se suman los resultados.</p>
<div class="formula">
Expansión por la fila i:<br>
det(A) = a<sub>i1</sub>C<sub>i1</sub> + a<sub>i2</sub>C<sub>i2</sub> + ... + a<sub>in</sub>C<sub>in</sub>
</div>
<p>Conviene elegir una fila o columna que tenga varios ceros, porque así se reducen los cálculos.</p>
<div class="ejemplo">
<strong>Ejemplo por la primera fila:</strong>
<p>A = [ [1, 2, 0], [3, 1, 4], [2, 0, 1] ]</p>
<p>det(A) = 1·M<sub>11</sub> − 2·M<sub>12</sub> + 0·M<sub>13</sub></p>
<p>M<sub>11</sub> = | [ [1,4], [0,1] ] | = (1)(1) − (4)(0) = 1</p>
<p>M<sub>12</sub> = | [ [3,4], [2,1] ] | = (3)(1) − (4)(2) = −5</p>
<p>det(A) = 1(1) − 2(−5) + 0</p>
<p><strong>det(A) = 11</strong></p>
</div>

<h3>6. Propiedades importantes de los determinantes</h3>
<ul>
<li>El determinante de una matriz identidad es 1.</li>
<li>Si una fila o columna está formada completamente por ceros, el determinante es 0.</li>
<li>Si dos filas o columnas son iguales, el determinante es 0.</li>
<li>Al intercambiar dos filas, el determinante cambia de signo.</li>
<li>Si una matriz tiene una fila o columna multiplicada por k, su determinante queda multiplicado por k.</li>
<li>Una matriz tiene inversa si y solo si su determinante es diferente de cero.</li>
</ul>

<h3>Conclusión</h3>
<p>Los determinantes permiten analizar matrices y son una herramienta fundamental para calcular inversas y resolver sistemas de ecuaciones. Para dominarlos es importante identificar el orden de la matriz y elegir el procedimiento adecuado: fórmula directa, Sarrus o expansión por cofactores.</p>
</section>`;