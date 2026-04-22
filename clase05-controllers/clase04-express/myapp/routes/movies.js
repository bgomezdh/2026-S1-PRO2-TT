// importar cosas
const express = require("express");
const router = express.Router();


// configurar cosas
router.get("/", function(req, res) {
    return res.send("Saludos desde la rutas de /movies/");
})


router.get("/new", function(req, res) {
    return res.send("En esta ruta se va a crear una nueva pelicula");
})

router.get("/edit/:idPelicula?", function(req, res) {
    return res.send("En esta ruta se va a editar la pelicula numero " + req.params.idPelicula);
})




//exportar cosas
module.exports = router;