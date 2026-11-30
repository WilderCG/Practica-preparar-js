function Disco() {
  this.nombre = ""
  this.grupo =""
  this.anio = ""
  this.tipo = ""
  this.localizacion = 0
  this.prestado = false

  this.introducirDatos = function(nombre, grupo, anio, tipo, localizacion) {
    this.nombre = nombre
    this.grupo = grupo
    this.anio = anio
    this.tipo = tipo
    this.localizacion = localizacion
  }
} 

let disco1 = new Disco()
disco1.introducirDatos("Hybrid Theory", "Linkin Park", "2000", "rock", 3)

console.log(disco1.nombre)
console.log(disco1.grupo)
console.log(disco1.anio)
console.log(disco1.tipo)
console.log(disco1.localizacion)
console.log(disco1.prestado)
