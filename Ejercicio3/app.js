import PromptSync from "prompt-sync";

const prompt = PromptSync();

let numero = parseInt(prompt("Ingrese un número: "));

if (numero > 0) {
  console.log("Número positivo");
} 

else if (numero < 0) {
  console.log("Número negativo");
} 

else {
  console.log("Cero");}
