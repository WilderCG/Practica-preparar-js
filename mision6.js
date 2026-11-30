function Heroe(nombre, nivel) {
  this.nombre = nombre
  this.nivel = nivel

  this.entrenar = function() {
    this.nivel = this.nivel + 1
  }
}

let heroe1 = new Heroe("Axe", 3)
let heroe2 = new Heroe("Invoker", 7)

heroe1.entrenar()
heroe1.entrenar()
heroe2.entrenar()


alert(heroe1.nivel)
alert(heroe2.nivel)
