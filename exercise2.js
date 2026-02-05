/*
Crear un programa en Javascript que realice lo siguiente:
Debe solicitar al usuario la temperatura en grados Celsius por prompt o por un input.
Debe convertir la temperatura ingresada de grados Celsius a grados Fahrenheit y Kelvin
Debe imprimir ambos resultados por consola o por el DOM.
Debe ser capaz de identificar si los datos de entrada sean de tipo number, en caso contrario debe mandar un mensaje de error y volver a solicitar los datos.
Prueba tu programa con las siguientes entradas para asegurarte que funcione correctamente:
Entrada: 
45.
Salida
Grados Kelvin: 318.15
Grados Fahrenheit: 113. 
Entrada:
 14.
Salida
Grados Kelvin: 287.15
Grados Fahrenheit: 57.2. 
Pruébalo con los valores numéricos que se te ocurran.
*/
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function convertor(celsius) {
    const fahrenheit = ((celsius * 1.8) + 32);
    const kelvin = celsius + 273.15;

    return `Grados Kelvin: ${kelvin}
Grados Fahrenheit: ${fahrenheit}`

}

function pregunta() {
    rl.question("Ingrese los grados Celsius a convertir: ", (c) => {

        const celsius = Number(c);

        if (isNaN(celsius)) {
            console.log(`Tipo de dato incorrecto " ${typeof c} ", inserte un numero\n`);
            pregunta();
        } else {
            console.log(convertor(celsius));
            rl.close();
        }
    });
}

pregunta();






