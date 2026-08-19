const prisma = require('../prismaClient');

exports.getMetrics = async (req, res) => {
  try {
    const [totalPosts, totalIssues, totalEvents, totalRecommendations] = await Promise.all([
      prisma.post.count(),
      prisma.issue.count(),
      prisma.event.count(),
      prisma.recommendation.count()
    ]);

    res.json({
      totalPosts,
      totalIssues,
      totalEvents,
      totalRecommendations,
      communityContributions: totalPosts + totalEvents + totalRecommendations
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch community metrics' });
  }
};
