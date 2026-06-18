console.log("Iniciando laboratorio...");

let edad = 20;           
let esEstudiante = true; 

console.log(typeof edad);         
console.log(typeof esEstudiante); 

let nombre = "Ana";

let saludo = `Hola ${nombre}, tienes ${edad} años.`;
console.log(saludo);

let multilinea = `Primera línea
Segunda línea
Tercera línea`;
console.log(multilinea);

let sabor = "chocolate";

if (sabor === "chocolate") {
    console.log("¡Elegiste chocolate!");
} else {
    console.log("Elegiste otro sabor.");
}

let opcion = 2;

switch (opcion) {
    case 1:
        console.log("Opción 1 seleccionada.");
        break;
    case 2:
        console.log("Opción 2 seleccionada.");
        break;
    case 3:
        console.log("Opción 3 seleccionada.");
        break;
    default:
        console.log("Opción no válida.");
}

for (let i = 0; i < 10; i++) {
    console.log(`Iteración número: ${i}`);
}
