// Solicitar la cantidad de números
let n = parseInt(prompt("Ingrese la cantidad de números de Fibonacci:"));

let a = 0;
let b = 1;
let serie = "";

for (let i = 0; i < n; i++) {
    serie += a;

    if (i < n - 1) {
        serie += ", ";
    }

    let siguiente = a + b;
    a = b;
    b = siguiente;
}

// Mostrar la serie
alert("Los primeros " + n + " números de Fibonacci son:\n" + serie);