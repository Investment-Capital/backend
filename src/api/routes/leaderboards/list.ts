import leaderboardConfig from "../../../config/leaderboardConfig";
import Route from "../../../types/route";

export default {
  path: "/leaderboards/list/:leaderboard",
  method: "get",
  execute: async (_, req, res) => {
    const { leaderboard } = req.params;
    const page = Math.max(
      typeof req.query.page == "string" ? parseInt(req.query.page) : 1,
      1,
    );

    const getLeaderboard = leaderboardConfig[leaderboard];
    if (!getLeaderboard)
      return res.json({
        error: "This leaderboard doesn't exist",
      });

    const positions = await getLeaderboard(page);
    if (positions.length == 0)
      return res.json({
        error: "This page has no leaderboard positions",
      });

    res.json(positions);
  },
} satisfies Route;
