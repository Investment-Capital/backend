import { model, Schema } from "mongoose";
import ShopConfig from "../../types/shopConfig";

const shopConfig = new Schema<ShopConfig>({
  permanent: Boolean,
  name: String,
  icon: String,
  id: String,
  basePrice: Number,
  tiers: Number,
  priceScale: Number,

  rewards: {
    upgrade: {
      type: { type: String },
      effect: String,
      amount: Number,
    },
    xp: Number,
  },
});

export default model("shopConfig", shopConfig);
