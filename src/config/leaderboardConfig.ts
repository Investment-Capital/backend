import { config } from "dotenv";
import LeaderboardPosition from "../types/leaderboardPosition";
import investors from "../database/schemas/investors";
config();

const pageSize = parseInt(process.env.MAX_PAGE_SIZE as string);

const leaderboardConfig: {
  [_: string]: (page: number) => Promise<LeaderboardPosition[]>;
} = {
  cash: async (page: number) =>
    (
      await investors
        .find()
        .sort({ cash: -1 })
        .skip((page - 1) * pageSize)
        .limit(pageSize)
    ).map((investor, index: number) => ({
      id: investor.account.profile.id,
      value: investor.cash,
      position: index + 1 + (page - 1) * pageSize,
    })),
};

export default leaderboardConfig;
