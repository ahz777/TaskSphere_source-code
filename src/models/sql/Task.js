const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const SqlTask = sequelize.define(
    'SqlTask',
    {
      id: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('todo', 'in-progress', 'done'),
        defaultValue: 'todo',
      },
      projectId: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: 'tasks',
      timestamps: true,
    }
  );

  return SqlTask;
};
