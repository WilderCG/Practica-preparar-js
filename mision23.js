function Disco() {
  this.nombre = ""
}

let disco1 = new Disco()
disco1.nombre = "Hybrid Theory"
let disco2 = new Disco()
disco2.nombre = "Meteora"
let disco3 = new Disco()
disco3.nombre = "Minutes to Midnight"
let disco4 = new Disco()
disco4.nombre = "A Thousand Suns"

let discos = []

discos.push(disco1)
discos.push(disco2)
discos.push(disco3)
discos.unshift(disco4)

discos.pop()
console.log(discos.length)

function mostrarDiscos(array) {

  for (let i = 0; i < array.length; i++) {
    console.log(array[i].nombre)
  }

}

function buscarDisco(array, nombreBuscado) {
  for (let i = 0; i < array.length; i++) {
    if (array[i].nombre == nombreBuscado) {
      console.log(array[i].nombre)
    }
  }
}

mostrarDiscos(discos)
buscarDisco(discos, "Hybrid Theory")

function mostrarInverso(array) {
  for (let i = array.length - 1; i >= 0; i--) {
    console.log(array[i].nombre);
  }
}

mostrarInverso(discos)