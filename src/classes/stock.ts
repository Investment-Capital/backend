import StockConfig from "../types/stockConfig";
import Upgrade from "./upgrade";
import UpgradeEnum from "../enums/upgrade";
import Investor from "../types/investor";
import UpgradeCalculationConfigs from "../types/upgradeCalculationConfigs";

class Stock {
  static ownershipLimit = (
    investor: Investor,
    stockConfig: StockConfig,
    upgradeCalculationConfigs: UpgradeCalculationConfigs,
  ) =>
    Upgrade.value(
      investor,
      UpgradeEnum.stockOwnershipLimit,
      stockConfig.defaultOwnershipLimit,
      upgradeCalculationConfigs,
    );

  static taxPercentage = (
    investor: Investor,
    owned: number,
    stockConfig: StockConfig,
    upgradeCalculationConfigs: UpgradeCalculationConfigs,
  ) =>
    Math.min(
      (owned /
        Stock.ownershipLimit(
          investor,
          stockConfig,
          upgradeCalculationConfigs,
        )) *
        stockConfig.maxTaxPercentage,
      stockConfig.maxTaxPercentage,
    );

  static calculateDividend = (
    investor: Investor,
    price: number,
    owned: number,
    stockConfig: StockConfig,
    upgradeCalculationConfigs: UpgradeCalculationConfigs,
  ) =>
    ((price * owned * stockConfig.dividendPercentage) / 100) *
    (1 -
      Stock.taxPercentage(
        investor,
        owned,
        stockConfig,
        upgradeCalculationConfigs,
      ) /
        100);

  static salesPrice = (
    investor: Investor,
    stockPrice: number,
    amountSold: number,
    owned: number,
    stockConfig: StockConfig,
    upgradeCalculationConfigs: UpgradeCalculationConfigs,
  ) =>
    stockPrice *
    amountSold *
    (1 -
      Stock.taxPercentage(
        investor,
        owned - amountSold * 0.5,
        stockConfig,
        upgradeCalculationConfigs,
      ) /
        100);
}

export default Stock;
