function Disco() {
  this.nombre = ""
  this.grupo = ""
  this.anio = ""
  this.tipo = ""
  this.localizacion = 0
  this.prestado = false

  this.introducirDatos = function (nombre, grupo, anio, tipo, localizacion) {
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

  this.mostrarInformacion = function () {
    console.log(this.nombre)
    console.log(this.grupo)
    console.log(this.anio)
    console.log(this.tipo)
    console.log(this.localizacion)
    console.log(this.prestado)
  }
}

let disco1 = new Disco()
disco1.introducirDatos("Hybrid Theory", "Linkin Park", "2000", "rock", 3)
let disco2 = new Disco()
disco2.introducirDatos("Meteora", "Linkin Park", "2003", "rock", 7)

disco1.cambiarLocalizacion(10)
disco2.cambiarPrestado(true)

disco1.mostrarInformacion()
disco2.mostrarInformacion()
