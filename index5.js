const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('Escribe 10 números separados por espacios:');

rl.on('line', (linea) => {
  const nums = linea.trim().split(' ');
  if (nums.length !== 10) {
    console.log('Oye, necesitas poner exactamente 10 números, intenta de nuevo:');
    return;
  }

  let distintos = [];
  for (let i = 0; i < nums.length; i++) {
    let n = parseInt(nums[i], 10);
    if (!distintos.includes(n)) {
      distintos.push(n);
    }
  }

  console.log('Cantidad de diferentes: ' + distintos.length);
  console.log('Números diferentes: ' + distintos.join(' '));
  rl.close();
});