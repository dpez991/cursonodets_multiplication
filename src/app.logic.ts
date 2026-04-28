import * as fs from "fs";
import { yarg } from "./config/plugins/args.plugin.js";

const { b:base, l:limit, s:showTable } = yarg;

// ! Forma del curso original de la tabla, cambio con uso de argumentos de curso
let outputMessage = '';
const headerMessage = `
=================================
        Tabla del ${ base }
=================================\n     
`;

for( let i = 1; i <= limit; i++ ) {
    outputMessage += `${ base } x ${ i } = ${ base * i }\n`;
};

outputMessage = headerMessage + outputMessage;
//mostrarlo solo si se esta en true el show
if(showTable == true){
    console.log(outputMessage);
}

const outputPath = `outputs`;
fs.mkdirSync(outputPath, { recursive: true });

fs.writeFileSync(`${ outputPath }/tabla-${ base }.txt`, outputMessage);
console.log('File created!');