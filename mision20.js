function Disco() {
  this.nombre = ""
}

let disco1 = new Disco()
disco1.nombre = "Meteora"
let disco2 = new Disco()
disco2.nombre = "Minutes to Midnight"
let disco3 = new Disco()
disco3.nombre = "Hybrid Theory"

let discos = []

discos.push(disco1)
discos.push(disco2)
discos.push(disco3)


function ordenarDiscos(array) {

  array.sort(function (a, b) {
    return a.nombre.localeCompare(b.nombre)
  })

  for (let i = 0; i < array.length; i++) {
    console.log(array[i].nombre);    
  }
}

ordenarDiscos(discos)

