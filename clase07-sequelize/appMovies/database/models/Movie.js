module.exports = function (sequelize, dataTypes) {


    /* ALIAS */
    let alias = "Movie";

    /* COLUMNAS */

    let cols = {
        id: {
            autoIncrement: true,
            primaryKey: true,
            type: dataTypes.INTEGER
        },
        title: {
            type: dataTypes.STRING
        },
        rating: {
            type: dataTypes.DECIMAL
        },
        awards: {
            type: dataTypes.INTEGER
        }
    }

    /* CONFIGURACION */
    let config = {
        tableName: "movies",
        timestamps: false,
        underscored: true
    }

    /* DEFINIR */

    const Movie = sequelize.define(alias, cols, config);


   //belongsTo

   Movie.associate = function(models) {

        Movie.belongsTo( models.Genre , {
            as: "genre",
            foreignKey: "genre_id"
        })
    
   }


    return Movie;
    
}