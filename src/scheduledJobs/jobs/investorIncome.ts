import Investor from "../../classes/investor";
import StockMarket from "../../classes/stockMarket";
import investors from "../../database/schemas/investors";
import levelConfig from "../../database/schemas/levelConfig";
import shopConfig from "../../database/schemas/shopConfig";
import stockConfig from "../../database/schemas/stockConfig";
import ScheduledJob from "../../types/scheduledJob";

export default {
  time: "0 * * * *",
  execute: async () => {
    const [stockPrices, stockConfigs, levelConfigs, shopConfigs] =
      await Promise.all([
        StockMarket.prices(),
        stockConfig.find(),
        levelConfig.find(),
        shopConfig.find(),
      ]);

    const investorStream = investors.find().cursor();
    for await (const investor of investorStream) {
      const income = Investor.income(investor, stockPrices, stockConfigs, {
        levelConfigs,
        shopConfigs,
      });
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
