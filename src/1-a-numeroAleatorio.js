// Crear un programa que reciba dos argumento y y me genere el número aleatorio entre esos dos valores. Si no me pasan los argumentos entonces por defecto usaré el valor del 1 al 100

const argumentos = process.argv;
const args = argumentos.slice(2);

//console.log(argumentos)
console.log(args);
// declarar variables de min y max
let min = 1;
let max = 100;

if (args.length === 2) {
  //pasar los args a numero
  const numero1 = parseInt(args[0]);
  const numero2 = parseInt(args[1]);

  // a) No importa en que orden agregarmos el numero menor y mayor. Almacenarlos en las variables que correspondan.
  //preguntar si los 2 nros son válidos
  if (!isNaN(numero1) && !isNaN(numero2) ) {
    if (numero1===numero2){
        console.log("⚠ Los números ingresados son iguales. Debe proponer un rango correcto, es decir con un número mayor que otro.")
    } else{
        min = Math.min(numero1, numero2);
        max = Math.max(numero1, numero2);
    }
  } else {
    console.log(
      `⚠ Rango inválido. Usaremos los valores por defecto min=1 y max=100`
    );
  }
}

// realizar el aleatorio
const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(`El número aleatorio entre ${min} y ${max} es ${aleatorio}`);
