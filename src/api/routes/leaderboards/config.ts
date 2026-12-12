import leaderboardConfig from "../../../config/leaderboardConfig";
import Route from "../../../types/route";

export default {
    path: "/leaderboards/config",
    method: "get",
    execute: (_, __, res) => res.json(Object.keys(leaderboardConfig))
} satisfies Route