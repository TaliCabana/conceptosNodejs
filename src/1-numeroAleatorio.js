// Crear un programa que reciba dos argumento y y me genere el número aleatorio entre esos dos valores. Si no me pasan los argumentos entonces por defecto usaré el valor del 1 al 100

const argumentos = process.argv;
const args = argumentos.slice(2);

// console.log(argumentos)
console.log(args);

// declarar variables de min y max
let min = 1;
let max = 100;

if (args.length === 2) {
  //pasar los args a numero
  const minParse = parseInt(args[0]);
  const maxParse = parseInt(args[1]);
  //preguntar si los 2 nros son válidos
  if (!isNaN(minParse) && !isNaN(maxParse) && minParse < maxParse) {
    min = minParse;
    max = maxParse;
  } else {
    console.log(
      "⚠ Rango inválido. Usaremos los valores por defecto min=1 y max=100 "
    );
  }
}
// realizar el aleatorio
const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(`El número aleatorio entre ${min} y ${max} es ${aleatorio}`);
