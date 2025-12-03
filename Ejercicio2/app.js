import PromptSync from "prompt-sync";

const prompt = PromptSync();

let edad = parseInt(prompt("Ingrese la edad del cliente: "));

let esEstudiante = prompt("¿Es estudiante? (si/no): ").toLowerCase();

let valorEntrada;


if (edad < 12) {
  valorEntrada = 5000;
} 

else if (edad >= 12 && edad <= 18) {
  valorEntrada = 8000;
} 

else {
  valorEntrada = 10000;
}

if (esEstudiante === "si") {
  let descuento = valorEntrada * 0.20;
  valorEntrada = valorEntrada - descuento;
  console.log(`Descuento de estudiante aplicado: ${descuento}`);
}

console.log(`El valor de la entrada es: ${valorEntrada}`);