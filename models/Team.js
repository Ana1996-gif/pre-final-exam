module.exports=(sequelize,Datatypes) => {
    const Team = sequelize.define("Team", {
        username: {
            type: Datatypes.STRING,
            allowNull: false

        },
        
    })
    Team.assocaite =(models)=> {
        Team
         Team.belongsTo(models.Player)
         Team.belongsTo(models.Match)
    }
    return Team;
}