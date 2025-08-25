const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('Pon 10 números, separados por espacios:\n', (linea) => {
  const nums = [...new Set(linea.trim().split(' '))].length;
  console.log('Números distintos:', nums);
  rl.close();
});