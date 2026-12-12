import investors from "../database/schemas/investors";
import InvestorType from "../types/investor";
import LevelConfig from "../types/levelConfig";
import StockConfig from "../types/stockConfig";
import StockMarketHistory from "../types/stockMarketHistory";
import Stock from "./stock";
import Upgrade from "./upgrade";
import UpgradeEnum from "../enums/upgrade";
import UpgradeCalculationConfigs from "../types/upgradeCalculationConfigs";

class Investor {
  static income = (
    investor: InvestorType,
    stockPrices: StockMarketHistory[],
    stockConfigs: StockConfig[],
    upgradeCalculationConfigs: UpgradeCalculationConfigs,
  ) => {
    let income = 0;

    for (const stockId of investor.stocks.keys()) {
      const owned = investor.stocks.get(stockId);
      const stockConfig = stockConfigs.find((config) => config.id == stockId);
      const price = stockPrices.find((data) => data.id == stockId)?.price;

      if (!stockConfig || !price || !owned) continue;
      income += Stock.calculateDividend(
        investor,
        price,
        owned,
        stockConfig,
        upgradeCalculationConfigs,
      );
    }

    return Upgrade.value(
      investor,
      UpgradeEnum.income,
      income,
      upgradeCalculationConfigs,
    );
  };

  static level = (xp: number, levelConfigs: LevelConfig[]) => {
    let level = 0;

    while (true) {
      const config = levelConfigs.find((config) => config.level == level + 1);
      if (!config || config.xpRequirement > xp) break;

      level += 1;
      xp -= config.xpRequirement;
    }

    return level;
  };

  static giveXp = async (
    //  move to database watcher
    investor: InvestorType,
    baseAmount: number,
    upgradeCalculationConfigs: UpgradeCalculationConfigs,
  ) => {
    const amount = Upgrade.value(
      investor,
      UpgradeEnum.xp,
      baseAmount,
      upgradeCalculationConfigs,
    );
    const level = Investor.level(
      investor.xp,
      upgradeCalculationConfigs.levelConfigs,
    );
    const newLevel = Investor.level(
      investor.xp + amount,
      upgradeCalculationConfigs.levelConfigs,
    );

    const rewards = {
      cash: 0,
      stocks: new Map(),
    };

    for (let rewardLevel = level + 1; rewardLevel <= newLevel; rewardLevel++) {
      const config = upgradeCalculationConfigs.levelConfigs.find(
        (config) => config.level == rewardLevel,
      );
      rewards.cash += config?.rewards.cash ?? 0;
      for (const [id, amount] of config?.rewards.stocks ?? []) {
        rewards.stocks.set(id, (rewards.stocks.get(id) ?? 0) + amount);
      }
    }

    await investors.updateOne(
      { "account.profile.id": investor.account.profile.id },
      {
        $inc: {
          xp: amount,
          cash: rewards.cash,
          ...Object.fromEntries(
            [...rewards.stocks].map(([id, stockAmount]) => [
              `stocks.${id}`,
              stockAmount,
            ]),
          ),
        },
      },
    );
  };
}

export default Investor;
