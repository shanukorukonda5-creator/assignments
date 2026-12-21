const mongoose = require("mongoose");
const Task = require("../models/Task");

// @desc    Get comprehensive dashboard analytics for authenticated user
// @route   GET /api/stats/dashboard
const getDashboardStats = async (req, res, next) => {
  try {
    const userObjectId = new mongoose.Types.ObjectId(req.user.id);

    // 7 days ago cutoff for weekly progress
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const [analytics] = await Task.aggregate([
      { $match: { userId: userObjectId } },
      {
        $facet: {
          // 1. Counts grouped by status
          byStatus: [
            { $group: { _id: "$status", count: { $sum: 1 } } },
          ],
          // 2. Counts grouped by priority
          byPriority: [
            { $group: { _id: "$priority", count: { $sum: 1 } } },
          ],
          // 3. Subject breakdown (total vs completed per subject)
          subjectBreakdown: [
            {
              $group: {
                _id: "$subject",
                totalTasks: { $sum: 1 },
                completedTasks: {
                  $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
                },
                pendingTasks: {
                  $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] },
                },
              },
            },
            {
              $project: {
                _id: 0,
                subject: "$_id",
                totalTasks: 1,
                completedTasks: 1,
                pendingTasks: 1,
                completionRate: {
                  $cond: [
                    { $gt: ["$totalTasks", 0] },
                    { $round: [{ $multiply: [{ $divide: ["$completedTasks", "$totalTasks"] }, 100] }, 1] },
                    0,
                  ],
                },
              },
            },
            { $sort: { totalTasks: -1 } },
          ],
          // 4. Weekly progress (tasks created & completed in the last 7 days grouped by date)
          weeklyProgress: [
            { $match: { updatedAt: { $gte: sevenDaysAgo } } },
            {
              $group: {
                _id: { $dateToString: { format: "%Y-%m-%d", date: "$updatedAt" } },
                tasksTouched: { $sum: 1 },
                completedCount: {
                  $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
                },
              },
            },
            {
              $project: {
                _id: 0,
                date: "$_id",
                tasksTouched: 1,
                completedCount: 1,
              },
            },
            { $sort: { date: 1 } },
          ],
        },
      },
    ]);

    // Convert status & priority arrays into clean key-value maps
    const statusCounts = { pending: 0, "in-progress": 0, completed: 0 };
    analytics.byStatus.forEach(({ _id, count }) => {
      if (_id) statusCounts[_id] = count;
    });

    const priorityCounts = { low: 0, medium: 0, high: 0 };
    analytics.byPriority.forEach(({ _id, count }) => {
      if (_id) priorityCounts[_id] = count;
    });

    const totalTasks = Object.values(statusCounts).reduce((sum, n) => sum + n, 0);
    const completionRate =
      totalTasks > 0 ? Number(((statusCounts.completed / totalTasks) * 100).toFixed(1)) : 0;

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalTasks,
          completionRate: `${completionRate}%`,
        },
        byStatus: statusCounts,
        byPriority: priorityCounts,
        subjectBreakdown: analytics.subjectBreakdown,
        weeklyProgress: analytics.weeklyProgress,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
