// importar cosas
const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController")


// configurar cosas
router.get("/", movieController.index);


router.get("/new", movieController.create)

router.get("/edit/:idPelicula?", movieController.edit)


//exportar cosas
module.exports = router;