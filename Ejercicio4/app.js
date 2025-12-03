import PromptSync from "prompt-sync";

const prompt = PromptSync();

console.log("----- CAJERO AUTOMÁTICO -----");
console.log("");
console.log("1. Consultar saldo");
console.log("2. Retirar dinero");
console.log("3. Depositar dinero");
console.log("4. Salir");
console.log("");

let opcion = parseInt(prompt("Ingrese una opción (1-4): "));


switch (opcion) {
  case 1:
    console.log("Consultando saldo...");
    break;

  case 2:
    console.log("Retirando dinero...");
    break;

  case 3:
    console.log("Depositando dinero...");
    break;

  case 4:
    console.log("Saliendo del cajero. ¡Hasta pronto!");
    break;

  default:
    console.log("Error: Debe ingresar un numero que este entre 1 y 4");
}