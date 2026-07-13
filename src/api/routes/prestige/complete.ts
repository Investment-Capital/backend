import Upgrade from "../../../classes/upgrade";
import UpgradeEnum from "../../../enums/upgrade";
import investors from "../../../database/schemas/investors";
import Route from "../../../types/route";
import Investor from "../../../classes/investor";

export default {
  path: "/prestige/complete",
  method: "post",
  authorized: true,
  execute: async (_, __, res, investor, upgradeCalculationConfigs) => {
    const prestige = investor.prestige + 1;
    const config = upgradeCalculationConfigs.prestigeConfigs.find(
      (config) => config.prestige == prestige,
    );

    if (!config)
      return res.json({
        error: "You are already at the max prestige",
      });

    if (config.cashRequirement > investor.cash)
      return res.json({
        error: `You need at least $${config.cashRequirement} cash to prestige`,
      });

    await investors.updateOne(
      {
        "account.profile.id": investor.account.profile.id,
      },
      {
        cash: Upgrade.value(
          investor,
          UpgradeEnum.startingCash,
          undefined,
          upgradeCalculationConfigs,
        ),
        prestige,
        stocks: [],
        shop: upgradeCalculationConfigs.shopConfigs
          .filter((config) => !config.permanent)
          .reduce((all: Record<string, any>, config) => {
            all[config.id] = 0;
            return all;
          }, {}),
      },
    );
    Investor.giveXp(investor, config.rewards.xp, upgradeCalculationConfigs);

    res.json({
      success: `You are now prestige ${prestige}`,
    });
  },
} satisfies Route;
