const movieController = {
  index: function (req, res) {
    let peliculaEnviada = "Rapidos y furiosos 15";

    let listaPeliculas= ["Cars 1", "cars 2", "cars 3"];

    return res.render("movies", {datos: peliculaEnviada, lista: listaPeliculas})
    return res.send("");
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
