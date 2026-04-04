import { model, Schema } from "mongoose";
import LevelConfig from "../../types/levelConfig";

const levelConfig = new Schema<LevelConfig>({
  level: Number,
  xpRequired: Number,
  rewards: {
    cash: { type: Number, default: 0 },
    stocks: { type: Map, of: Number, default: new Map() },
    upgrades: {
      type: Map,
      of: {
        effect: String,
        amount: Number,
      },
      default: new Map(),
    },
  },
});

export default model("levelConfig", levelConfig);
