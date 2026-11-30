function Disco() {
  this.nombre = ""
  this.grupo =""
  this.anio = ""
  this.tipo = ""
  this.localizacion = 0
  this.prestado = false
} 

let disco1 = new Disco()
disco1.nombre = "Hybrid Theory"
disco1.grupo = "Linkin Park"

console.log(disco1.nombre)
console.log(disco1.grupo)
console.log(disco1.prestado)