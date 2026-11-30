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


function mostrarDiscos(array) {

  for (let i = 0; i < array.length; i++) {
      console.log(array[i].nombre);
  }
}

mostrarDiscos(discos)

