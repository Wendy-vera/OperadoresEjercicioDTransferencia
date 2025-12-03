import PromptSync from "prompt-sync";

const prompt = PromptSync();

let notaFinal = parseFloat(prompt("Ingrese la nota final: "));
let asistencia = parseFloat(prompt("Ingrese el porcentaje de asistencia: "));

if (notaFinal >= 60 && asistencia >= 80) {
  console.log("Aprobado");
} 

else {
  console.log("Reprobado");
}