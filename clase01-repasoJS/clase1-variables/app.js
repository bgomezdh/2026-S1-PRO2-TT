let edad = 32;
let nombre = "brian";

//console.log("Hola mi nombre es " + nombre + " y tengo "+ edad + " años");


/* repaso js */

let vehiculo = {
    color : "Verde",
    modelo: "Cronos",
    annio: "2021",
    acelerar: function() {
        return "El "+ this.modelo + " esta acelerando";
    },
    frenar: function() {
        return `el ${this.modelo} esta frenando`;
    }
}

console.log(vehiculo.frenar());


/* ----------------------------------- for ------------------------------- */

let ciudades = ["Buenos aires", "Cordoba", "Misiones", "La Plata"];

for (let i = 0; i < ciudades.length; i++) {
    const element = ciudades[i];

    console.log("Visitando la ciudad de : " + element);  
}

/* ------------------- obj literales con metodos */

const calculadora = {
    sumar: function(a, b) {
        return a + b;
    },
    retar: function(a, b) {
        return a - b;
    },
    multi: function(a, b) {
        return a * b;
    },
    div: function(a, b) {
        return a / b;
    }
}

console.log(calculadora.multi(4,8));
