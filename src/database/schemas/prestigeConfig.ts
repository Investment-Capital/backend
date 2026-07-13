import { model, Schema } from "mongoose";
import PrestigeConfig from "../../types/prestigeConfig";

const prestigeConfig = new Schema<PrestigeConfig>({
  prestige: Number,
  cashRequirement: Number,
  rewards: {
    xp: Number,
    upgrades: {
      type: Map,
      of: {
        effect: String,
        amount: Number,
      },
    },
  },
});

export default model("prestigeConfig", prestigeConfig);
