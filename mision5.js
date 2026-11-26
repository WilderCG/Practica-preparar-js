function Heroe(nombre, nivel, vida) {
  this.nombre = nombre
  this.nivel = nivel
  this.vida = vida
}

let heroe1 = new Heroe("Axe", 5, 100)
let heroe2 = new Heroe("Invoker", 8, 150)

alert(heroe1.nombre)
alert(heroe1.nivel)

alert(heroe2.nombre)
alert(heroe2.vida)