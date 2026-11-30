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

let nombreBuscado = "Meteora"

for (let i = 0; i < discos.length; i++) {
  if (discos[i].nombre === nombreBuscado) {
    console.log(discos[i].nombre);
  }
}

