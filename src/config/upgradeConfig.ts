import Upgrade from "../enums/upgrade";
import UpgradeConfig from "../types/upgradeConfig";

const upgradeConfig: { [_ in Upgrade]: UpgradeConfig } = {
  startingCash: {
    allowedEffects: ["multiplication", "addition"],
    baseValue: 1_000,
  },
  stockOwnershipLimit: {
    allowedEffects: ["multiplication", "addition"],
    baseValue: null,
  },
  xp: {
    allowedEffects: ["multiplication"],
    baseValue: null,
  },
  income: {
    allowedEffects: ["addition", "multiplication"],
    baseValue: null,
  },
};

export default upgradeConfig;
