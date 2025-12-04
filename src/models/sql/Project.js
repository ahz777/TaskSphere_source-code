const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const SqlProject = sequelize.define(
    'SqlProject',
    {
      id: {
        type: DataTypes.STRING(24),
        primaryKey: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: 'projects',
      timestamps: true,
    }
  );

  return SqlProject;
};
