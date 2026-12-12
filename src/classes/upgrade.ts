import UpgradeEnum from "../enums/upgrade";
import UpgradeType from "../types/upgrade";
import upgradeConfig from "../config/upgradeConfig";
import InvestorType from "../types/investor";
import Investor from "./investor";
import UpgradeCalculationConfigs from "../types/upgradeCalculationConfigs";

class Upgrade {
  static apply = (baseValue: number, upgrades: Omit<UpgradeType, "type">[]) => {
    let addition = 0;
    let multiplication = 1;

    for (const upgrade of upgrades) {
      if (upgrade.effect == "addition") addition += upgrade.amount;
      else multiplication += upgrade.amount - 1;
    }

    return (baseValue + addition) * multiplication;
  };

  static value = (
    investor: InvestorType,
    upgrade: UpgradeEnum,
    baseValue: number | undefined,
    upgradeCalculationConfigs: UpgradeCalculationConfigs,
  ) => {
    const config = upgradeConfig[upgrade];

    if (config.baseValue == null && baseValue == undefined)
      throw new Error(
        `You need to apply a base value, as ${upgrade} has no default one`,
      );

    if (config.baseValue && baseValue)
      throw new Error(`You can't have two base values for ${upgrade}`);

    let upgrades: Omit<UpgradeType, "type">[] = [];

    // Apply the upgrades from the investors level
    const level = Investor.level(
      investor.xp,
      upgradeCalculationConfigs.levelConfigs,
    );
    for (const config of upgradeCalculationConfigs.levelConfigs.filter(
      (config) => config.level <= level,
    )) {
      const levelUpgrade = config.rewards.upgrades.get(upgrade);
      if (levelUpgrade) upgrades.push(levelUpgrade);
    }

    // Apply the upgrades from what the investor has purchased from the shop
    for (const config of upgradeCalculationConfigs.shopConfigs) {
      const tier = investor.shop.get(config.id);
      if (tier && config.rewards.upgrade.type == upgrade)
        upgrades.push(...new Array(tier).fill(config.rewards.upgrade));
    }

    // Apply the upgrades from the investors prestige
    for (const config of upgradeCalculationConfigs.prestigeConfigs.filter(
      (config) => config.prestige <= investor.prestige,
    )) {
      const prestigeUpgrade = config.rewards.upgrades.get(upgrade);
      if (prestigeUpgrade) upgrades.push(prestigeUpgrade);
    }

    return Upgrade.apply((config.baseValue ?? baseValue) as number, upgrades);
  };
}

export default Upgrade;
