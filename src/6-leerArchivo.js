// Modulos nativos: fs, http, path, , os
// Módulos de terceros

// import fs from 'fs'
const fs = require('fs')

try{
    const data = fs.readFileSync('./personajes.txt', 'utf-8')
    console.log(data)
}catch(error){
    console.error(`Ocurrió un error al leer el archivo de forma sincrona: \n  ${error}`)
}