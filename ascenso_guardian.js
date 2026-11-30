function Videojuego(params) {
  this.titulo = ""
  this.genero = ""
  this.precio = 0
  this.vendido = false

  this.introducirDatos = function (titulo, genero, precio) {
    this.titulo = titulo
    this.genero = genero
    this.precio = precio
  }

  this.cambiarPrecio = function (nuevoPrecio) {
    this.precio = nuevoPrecio
  }

  this.cambiarVendido = function (nuevoEstado) {
    this.vendido = nuevoEstado
  }

  this.mostrarInformacion = function () {
    console.log(this.titulo)
    console.log(this.genero)
    console.log(this.precio)
    console.log(this.vendido)
  }
}

let videojuego1 = new Videojuego()
let videojuego2 = new Videojuego()

videojuego1.introducirDatos("Dota 2", "MOBA", 0)
videojuego2.introducirDatos("Minecraft", "Supervivencia", 30)

videojuego2.cambiarPrecio(25)
videojuego1.cambiarVendido(true)

videojuego1.mostrarInformacion()
videojuego2.mostrarInformacion()