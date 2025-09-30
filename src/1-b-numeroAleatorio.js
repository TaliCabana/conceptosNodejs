// Crear un programa que reciba dos argumento y y me genere el número aleatorio entre esos dos valores. Si no me pasan los argumentos entonces por defecto usaré el valor del 1 al 100

const argumentos = process.argv;
const args = argumentos.slice(1);

// console.log(argumentos)
console.log(args);

// declarar variables de min y max
let min = 1;
let max = 100;

if (args.length === 1) {
  //b) Si solo cargamos un número
  console.log("numeroUnico:", numeroUnico);
  const numeroUnico = parseInt(args[0]);

  //preguntar si el único nro es válido
  if (!isNaN(numeroUnico)) {
    if (numeroUnico < 100) {
      min = numeroUnico;
      max = 100;
    }else {
    console.log(
      "⚠ El número ingresado debe ser menor que 100 para usarse como el mínimo del rango. Entonces para la obtencion del número aleatorio se usarán los números predeterminados."
    );
  } 
  }else{
    console.log("⚠ El argumento ingresado debe ser un número válido. Para la obtencion del número aleatorio se usarán los números predeterminados.")
  }
}
// realizar el aleatorio
const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(`El número aleatorio entre ${min} y ${max} es ${aleatorio}`);
