const asyncHandler = require('../utils/asyncHandler');
const reportService = require('../services/reportService');

exports.generateTaskReport = asyncHandler(async (req, res) => {
  const report = await reportService.generateTaskSummaryReport();
  res.json(report);
});
