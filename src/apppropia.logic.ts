import * as fs from "fs";
import { yarg } from "./config/plugins/args.plugin.js";

console.log(yarg);

// imprimir en un console log un header y la tabla del 5
// grabar en el archivo de salida
// path: outputs/tabla-5.txt

// la base sale del argumento y tambien el limite como veces que se multiplica
// ! Forma del curso original de la tabla, cambio con uso de argumentos propio
let outputMessage = '';
const base = yarg.b;
const headerMessage = `
=================================
        Tabla del ${ base }
=================================\n     
`;

for( let i = 1; i <= yarg.l; i++ ) {
    outputMessage += `${ base } x ${ i } = ${ base * i }\n`;
};

outputMessage = headerMessage + outputMessage;
//mostrarlo solo si se esta en true el show
if(yarg.s == true){
    console.log(outputMessage);
}

const outputPath = `outputs`;
fs.mkdirSync(outputPath, { recursive: true });

fs.writeFileSync(`${ outputPath }/tabla-${ base }.txt`, outputMessage);
console.log('File created!');

// ! Intento propio #2, mejorado en base al curso, menos lineas
// const num: number = 5;

// const header: string = `
// ===========================================
//                Tabla del ${num}
// ===========================================
// \n`;

// let newData = header;

// for (let i: number = 1; i <= 10; i++) {
//     newData += `${num} x ${i} = ${num * i}\n`;
// }

// console.log(newData);

// const outputPath = 'outputs';
// fs.mkdirSync(outputPath, { recursive: true });

// fs.writeFileSync(`${outputPath}/tabla-${num}.txt`, newData);
// console.log('File created!');

// ! Intento propio #1, mas primitivo
// const num: number = 5;

// const header: string = `
// ===========================================
//                Tabla del ${num}
// ===========================================
// `;

// let newData: string = ``;

// newData += header + "\n";

// for (let i: number = 1; i <= 10; i++) {
//     let multiplicacion: number = num * i;
//     let resultado: string = ``;

//     resultado += `${num} x ${i} = ${multiplicacion}`;
//     newData += resultado + "\n";
// }

// console.log(newData);

// if (!fs.existsSync("outputs")) {
//     fs.mkdirSync("outputs");
// }

// fs.writeFileSync("outputs/tabla-5.txt", newData);