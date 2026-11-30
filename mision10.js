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

  this.cambiarLocalizacion = function (nuevaLocalizacion) {
    this.localizacion = nuevaLocalizacion
  }

  this.cambiarPrestado = function (nuevoEstado) {
    this.prestado = nuevoEstado
  }
} 

let disco1 = new Disco()
disco1.introducirDatos("Hybrid Theory", "Linkin Park", "2000", "rock", 3)
disco1.cambiarPrestado(true)
console.log(disco1.prestado)
disco1.cambiarPrestado(false)
console.log(disco1.prestado)



