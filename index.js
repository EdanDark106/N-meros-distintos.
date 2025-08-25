const a = 13;
constb = "hola";
let c = "quetal";
d = b + " " + c;
console.log(d)
e = `$(b) $(c)`;
console.log(e);

function saludo(){
    return `$(b) $(c)`;
}
console.log(`saludo: $(saludo(nombre))`);