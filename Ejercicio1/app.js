import PromptSync from "prompt-sync"

const prompt = PromptSync();

let usuario = prompt("Ingrese el nombre de usuario: ");
let contraseña = prompt("Ingrese la contraseña: ");

if (usuario === "admin" && contraseña === "1234") {
  console.log("Acceso concedido");
} 

else {
  console.log("Acceso denegado");
}