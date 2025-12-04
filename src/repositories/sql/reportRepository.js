const { SqlProject, SqlTask } = require('../../models/sql');

const getTaskSummaryPerProject = async () => {
  const projects = await SqlProject.findAll({
    include: [
      {
        model: SqlTask,
        as: 'tasks',
      },
    ],
  });

  return projects.map((p) => {
    const total = p.tasks.length;
    const done = p.tasks.filter((t) => t.status === 'done').length;
    return {
      projectId: p.id,
      projectTitle: p.title,
      totalTasks: total,
      completedTasks: done,
    };
  });
};

module.exports = {
  getTaskSummaryPerProject,
};
