const { getTaskSummaryPerProject } = require('../repositories/sql/reportRepository');
const { writeJsonReport, writeTextReport } = require('../utils/reportGenerator');
const ApiError = require('../utils/ApiError');

const generateTaskSummaryReport = async () => {
  const summary = await getTaskSummaryPerProject();
  if (!summary.length) {
    throw new ApiError('No data available for report', 404);
  }

  const jsonPath = await writeJsonReport('task-summary.json', summary);

  const lines = summary.map(
    (s) => `Project: ${s.projectTitle} | Total: ${s.totalTasks} | Completed: ${s.completedTasks}`
  );
  await writeTextReport('task-summary.txt', lines.join('\n'));

  return {
    message: 'Report generated',
    files: {
      json: jsonPath,
      text: 'reports/task-summary.txt',
    },
    summary,
  };
};

module.exports = {
  generateTaskSummaryReport,
};
