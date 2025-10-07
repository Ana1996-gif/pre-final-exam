module.exports=(sequelize,Datatypes) => {
    const Match= sequelize.define("Match", {
    home_team_id:{
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    away_team_id:{
        type: DataTypes.INTEGER,
        allowNull:false
    },
    schedule_date:{
        type: DataTypes.DATE,
        allowNull: false,
    },
        location: {
            type: Datatypes.STRING,
            allowNull: false

     },
        home_score: {
            type: Datatypes.INTEGER,
            allowNull: true
        },
        away_score:{
            type:Datatypes.IMTEGER,
            alloeNull: true
        },
        winner_id:{
            type: DataType.INTEGER,
            allowNull: true
        }

    })
    Match.assocaite =(models)=> {
         Match.hasMany(models.player);
    }
    return Macth;

}