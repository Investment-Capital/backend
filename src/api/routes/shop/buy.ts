import z from "zod";
import Route from "../../../types/route";
import Shop from "../../../classes/shop";
import investors from "../../../database/schemas/investors";
import Upgrade from "../../../classes/upgrade";
import UpgradeEnum from "../../../enums/upgrade";

export default {
  authorized: true,
  method: "post",
  path: "/shop/buy",
  schema: {
    id: z.string(),
  },
  execute: async (_, req, res, investor, upgradeCalculationConfigs) => {
    const { id } = req.body;
    const config = upgradeCalculationConfigs.shopConfigs.find(
      (config) => config.id == id,
    );

    if (!config)
      return res.json({
        error: "Invalid shop id",
      });

    const currentTier = investor.shop.get(id) ?? 0;

    if (currentTier + 1 > config.tiers)
      return res.json({
        error: `This shop item only has ${config.tiers} tiers, you are on tier ${currentTier} already`,
      });

    const cost = Shop.cost(currentTier + 1, config);

    if (investor.cash < cost)
      return res.json({
        error: `This costs ${cost}, you don't have enough cash`,
      });

    const xp = Upgrade.value(
      investor,
      UpgradeEnum.xp,
      config.rewards.xp,
      upgradeCalculationConfigs,
    );

    await investors.updateOne(
      {
        "account.profile.id": investor.account.profile.id,
      },
      {
        $inc: {
          [`shop.${id}`]: 1,
          cash: -cost,
          xp,
        },
      },
    );

    res.json({ cost });
  },
} satisfies Route;
