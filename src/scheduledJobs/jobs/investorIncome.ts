import Investor from "../../classes/investor";
import StockMarket from "../../classes/stockMarket";
import investors from "../../database/schemas/investors";
import stockConfig from "../../database/schemas/stockConfig";
import getUpgradeCalculationConfigs from "../../functions/getUpgradeCalculationConfigs";
import ScheduledJob from "../../types/scheduledJob";

export default {
  time: "0 * * * *",
  execute: async () => {
    const [stockPrices, stockConfigs, upgradeCalculationConfigs] =
      await Promise.all([
        StockMarket.prices(),
        stockConfig.find(),
        getUpgradeCalculationConfigs(),
      ]);

    const investorStream = investors.find().cursor();
    for await (const investor of investorStream) {
      const income = Investor.income(
        investor,
        stockPrices,
        stockConfigs,
        upgradeCalculationConfigs,
      );
      await investors.updateOne(
        {
          "account.profile.id": investor.account.profile.id,
        },
        {
          $inc: {
            cash: income,
          },
        },
      );
    }
  },
} satisfies ScheduledJob;
