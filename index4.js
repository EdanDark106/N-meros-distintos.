
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingresa diez números separados por espacios: ', (respuesta) => {
    const entrada = respuesta.trim().split(/\s+/);
    
    if (entrada.length !== 10) {
        console.log('Por favor, ingresa exactamente diez números.');
        rl.close();
        return;
    }

    const numerosDiferentes = [];
    for (let i = 0; i < entrada.length; i++) {
        const num = parseInt(entrada[i], 10);
        if (!numerosDiferentes.includes(num)) {
            numerosDiferentes.push(num);
        }
    }

    console.log(`La cantidad de números distintos es: ${numerosDiferentes.length}`);
    console.log(`Los números distintos son: ${numerosDiferentes.join(' ')}`);
    rl.close();
});