const movieController = {
  index: function (req, res) {
    return res.send(
      "Saludos desde la rutas de /movies/ que debe mostrar todas las peliculas",
    );
  },
  create: function (req, res) {
    return res.send("En esta ruta se va a crear una nueva pelicula");
  },
  edit: function (req, res) {
    return res.send(
      "En esta ruta se va a editar la pelicula numero " + req.params.idPelicula,
    );
  },
};

module.exports = movieController;
