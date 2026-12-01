function Disco() {
  this.nombre = ""
}

let disco1 = new Disco()
disco1.nombre = "Hybrid Theory"
let disco2 = new Disco()
disco2.nombre = "Meteora"
let disco3 = new Disco()
disco3.nombre = "Minutes to Midnight"

let discos = []

discos.push(disco1)
discos.push(disco2)
discos.push(disco3)


function mostrarDiscosInverso(array) {

  for (let i = array.length - 1; i >= 0; i--) {
      console.log(array[i].nombre);
  }
}

mostrarDiscosInverso(discos)

