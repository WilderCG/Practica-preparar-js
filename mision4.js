let heroe = {
  nombre: "Axe",
  vida: 50,
  nivel: 3,

  curar: function() {
    this.vida = this.vida + 20
  },
  
  mostrarVida: function () {
    console.log(this.vida)
  }

}

heroe.mostrarVida()
heroe.curar()
heroe.mostrarVida()
