import LeaderboardConfig from "../types/leaderboardConfig";
import { config } from "dotenv";
config();

// const pageSize = parseInt(process.env.MAX_PAGE_SIZE as string);

const leaderboardConfig: { [_: string]: Promise<LeaderboardConfig> } = {};

export default leaderboardConfig;
