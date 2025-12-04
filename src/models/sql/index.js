const { sequelize } = require('../../config/sql');
const ProjectModel = require('./Project');
const TaskModel = require('./Task');

const SqlProject = ProjectModel(sequelize);
const SqlTask = TaskModel(sequelize);

SqlProject.hasMany(SqlTask, { foreignKey: 'projectId', as: 'tasks' });
SqlTask.belongsTo(SqlProject, { foreignKey: 'projectId', as: 'project' });

const syncSqlModels = async () => {
  console.log('Syncing SQL models...');
  await sequelize.sync({ alter: true });
  console.log('SQL models synced');
};

module.exports = { SqlProject, SqlTask, syncSqlModels };
