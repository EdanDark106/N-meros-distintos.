const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const numeros = [];
const cantidadNumeros = 10;
let contador = 0;

function preguntar() {
    rl.question(`Ingresa el número ${contador + 1}: `, (respuesta) => {
        const num = parseInt(respuesta, 10);
        if (!numeros.includes(num)) {
            numeros.push(num);
        }
        contador++;
        if (contador < cantidadNumeros) {
            preguntar();
        } else {
            // Mostrar resultados
            console.log(`La cantidad de números distintos es: ${numeros.length}`);
            console.log(`Los números distintos son: ${numeros.join(' ')}`);
            rl.close();
        }
    });
}

preguntar();


