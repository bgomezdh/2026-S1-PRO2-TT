var express = require('express');
var router = express.Router();


router.get('/', function(req, res, next) {
  res.send('Saludos desde la pagina de usuarios');
});

module.exports = router;
