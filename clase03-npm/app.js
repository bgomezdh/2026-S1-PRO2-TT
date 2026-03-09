/* siempre requerir los modulos que usare */
const moment = require('moment');
const seriesModulo = require('./series/series')

let result = moment().subtract(3, 'days').calendar();


console.log(seriesModulo.lista[2]);

