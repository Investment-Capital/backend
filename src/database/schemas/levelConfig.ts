import { model, Schema } from "mongoose";
import LevelConfig from "../../types/levelConfig";

const levelConfig = new Schema<LevelConfig>({
  level: Number,
  xpRequirement: Number,
  rewards: {
    cash: { type: Number },
    stocks: { type: Map, of: Number },
    upgrades: {
      type: Map,
      of: {
        effect: String,
        amount: Number,
      },
    },
  },
});

export default model("levelConfig", levelConfig);
