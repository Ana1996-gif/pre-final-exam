module.exports=(sequelize,Datatypes) => {
    const Player = sequelize.define("Player", {
        playername: {
            type: Datatypes.STRING,
            allowNull: false

        },
        position: {
            type: Datatypes.STRING,
            allowNull: false
        }
            })
    Player.assocaite =(models)=> {
         Player.hasMany(models.Match)
    }
    return Player;
}